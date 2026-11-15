"""Toute la logique Stripe vit ici. Les vues ne font que valider l'entrée et appeler ces fonctions."""

import json
import logging

import stripe
from django.conf import settings
from django.core.mail import send_mail
from django.db import IntegrityError, transaction
from django.utils import timezone

from contenus.models import Offre

from .models import Commande, EvenementStripe

logger = logging.getLogger(__name__)


class OffreNonPayable(Exception):
    """L'offre n'existe pas, n'est pas publiée, est gratuite ou est sur devis."""


class ErreurPaiement(Exception):
    """Stripe n'a pas pu créer la session de paiement."""


class SignatureInvalide(Exception):
    """Le webhook ne provient pas de Stripe (ou la charge utile est illisible)."""


# ---------------------------------------------------------------------------
# Création de la session de paiement
# ---------------------------------------------------------------------------


def creer_session_paiement(*, offre_slug, nom, email):
    """Crée la Commande (en attente) puis la session Stripe Checkout. Renvoie l'URL de paiement."""
    offre = Offre.objects.filter(slug=offre_slug).first()
    if offre is None or not offre.peut_etre_payee_en_ligne:
        raise OffreNonPayable(offre_slug)

    maintenant = timezone.now()
    commande = Commande.objects.create(
        offre=offre,
        nom_client=nom,
        email_client=email,
        montant_centimes=offre.prix_centimes,  # le prix vient TOUJOURS de la base
        cgv_acceptees_le=maintenant,
        execution_immediate_demandee_le=maintenant,
    )

    try:
        session = stripe.checkout.Session.create(**_parametres_session(commande), api_key=settings.STRIPE_SECRET_KEY)
    except stripe.StripeError as erreur:
        commande.statut = Commande.Statut.ANNULEE
        commande.save(update_fields=["statut"])
        logger.error("Création de session Stripe impossible pour la commande %s : %s", commande.pk, erreur)
        raise ErreurPaiement from erreur

    commande.stripe_session_id = session.id
    commande.save(update_fields=["stripe_session_id"])
    return session.url


def _parametres_session(commande):
    offre = commande.offre
    metadata = {"commande_id": str(commande.pk), "offre_slug": offre.slug}
    description = offre.description_courte or offre.nom
    facture = {"enabled": True, "invoice_data": {"description": offre.nom, "metadata": metadata}}
    if settings.FRANCHISE_TVA:
        description = f"{description} {settings.MENTION_TVA}."
        facture["invoice_data"]["footer"] = settings.MENTION_TVA

    return {
        "mode": "payment",
        "locale": "fr",
        "customer_email": commande.email_client,
        "client_reference_id": str(commande.pk),
        "line_items": [
            {
                "quantity": 1,
                "price_data": {
                    "currency": "eur",
                    "unit_amount": commande.montant_centimes,
                    "product_data": {"name": offre.nom, "description": description[:500]},
                },
            }
        ],
        "metadata": metadata,
        "payment_intent_data": {"metadata": metadata},
        "invoice_creation": facture,
        "success_url": f"{settings.SITE_URL}/merci?session_id={{CHECKOUT_SESSION_ID}}",
        "cancel_url": f"{settings.SITE_URL}/paiement-annule",
    }


# ---------------------------------------------------------------------------
# Webhook
# ---------------------------------------------------------------------------


def lire_evenement(payload, signature):
    """Vérifie la signature Stripe et renvoie l'événement sous forme de dict Python simple."""
    if not settings.STRIPE_WEBHOOK_SECRET:
        raise SignatureInvalide("STRIPE_WEBHOOK_SECRET non configuré")
    try:
        stripe.Webhook.construct_event(payload, signature or "", settings.STRIPE_WEBHOOK_SECRET)
    except (ValueError, stripe.SignatureVerificationError) as erreur:
        raise SignatureInvalide from erreur
    # Signature valide : on relit le JSON brut pour manipuler des dict, indépendamment de la version du SDK.
    return json.loads(payload)


TRAITEMENTS = {}


def traiter_evenement(evenement):
    """Applique un événement une seule fois. Renvoie False si l'événement avait déjà été traité."""
    traitement = TRAITEMENTS.get(evenement["type"])
    try:
        with transaction.atomic():
            EvenementStripe.objects.create(stripe_event_id=evenement["id"], type=evenement["type"])
            if traitement:
                traitement(evenement["data"]["object"])
    except IntegrityError:
        logger.info("Événement Stripe %s déjà traité : ignoré.", evenement["id"])
        return False
    return True


def _commande_de_la_session(session):
    commande_id = (session.get("metadata") or {}).get("commande_id")
    commande = Commande.objects.select_for_update().filter(stripe_session_id=session["id"]).first()
    if commande is None and commande_id:
        commande = Commande.objects.select_for_update().filter(pk=commande_id).first()
    if commande is None:
        logger.warning("Aucune commande pour la session Stripe %s.", session["id"])
    return commande


def _session_terminee(session):
    commande = _commande_de_la_session(session)
    if commande is None or commande.statut == Commande.Statut.PAYEE:
        return
    if session.get("payment_status") != "paid":
        # Moyens de paiement différés : on attendra checkout.session.async_payment_succeeded.
        logger.info("Session %s terminée mais pas encore payée.", session["id"])
        return
    commande.statut = Commande.Statut.PAYEE
    commande.payee_le = timezone.now()
    commande.stripe_payment_intent = session.get("payment_intent") or ""
    if not commande.stripe_session_id:
        commande.stripe_session_id = session["id"]
    commande.save(update_fields=["statut", "payee_le", "stripe_payment_intent", "stripe_session_id"])
    transaction.on_commit(lambda: envoyer_emails_commande_payee(commande))


def _session_expiree(session):
    commande = _commande_de_la_session(session)
    if commande and commande.statut == Commande.Statut.EN_ATTENTE:
        commande.statut = Commande.Statut.ANNULEE
        commande.save(update_fields=["statut"])


TRAITEMENTS.update(
    {
        "checkout.session.completed": _session_terminee,
        "checkout.session.async_payment_succeeded": _session_terminee,
        "checkout.session.expired": _session_expiree,
    }
)


# ---------------------------------------------------------------------------
# E-mails
# ---------------------------------------------------------------------------


def _montant(centimes):
    return f"{centimes / 100:.2f} €".replace(".", ",")


def envoyer_emails_commande_payee(commande):
    mention_tva = f"\n{settings.MENTION_TVA}." if settings.FRANCHISE_TVA else ""
    envois = [
        (
            f"Confirmation de votre commande : {commande.offre.nom}",
            (
                f"Bonjour {commande.nom_client},\n\n"
                f"Nous confirmons la réception de votre paiement pour « {commande.offre.nom} » "
                f"({_montant(commande.montant_centimes)}).{mention_tva}\n\n"
                "Gracia Ballossath vous contactera prochainement pour organiser votre première séance. "
                "Votre facture vous est envoyée séparément par notre prestataire de paiement Stripe.\n\n"
                "Pour toute question, répondez simplement à cet e-mail ou écrivez-nous via la page Contact : "
                f"{settings.SITE_URL}/contact\n\n"
                "À très bientôt,\nBadiege Society"
            ),
            [commande.email_client],
        ),
    ]
    if settings.FOUNDER_EMAIL:
        envois.append(
            (
                f"[Site] Nouvelle commande payée : {commande.offre.nom}",
                (
                    f"Commande n°{commande.pk}\n"
                    f"Offre : {commande.offre.nom}\n"
                    f"Montant : {_montant(commande.montant_centimes)}\n"
                    f"Client : {commande.nom_client} <{commande.email_client}>\n"
                    f"Payée le : {timezone.localtime(commande.payee_le):%d/%m/%Y %H:%M}\n"
                ),
                [settings.FOUNDER_EMAIL],
            )
        )
    for sujet, corps, destinataires in envois:
        try:
            send_mail(sujet, corps, settings.DEFAULT_FROM_EMAIL, destinataires)
        except Exception:
            logger.exception("Échec d'envoi d'un e-mail pour la commande %s.", commande.pk)
