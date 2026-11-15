import hashlib
import hmac
import json
import time
from types import SimpleNamespace

import pytest
import stripe
from django.core import mail

from paiements.models import Commande, EvenementStripe

pytestmark = pytest.mark.django_db

SECRET_WEBHOOK = "whsec_test_secret"
CORPS_CHECKOUT = {
    "offre_slug": "pack-test",
    "nom": "Alex Martin",
    "email": "alex@exemple.fr",
    "cgv_acceptees": True,
    "execution_immediate_demandee": True,
}


@pytest.fixture(autouse=True)
def configuration(settings):
    settings.STRIPE_SECRET_KEY = "sk_test_factice"
    settings.STRIPE_WEBHOOK_SECRET = SECRET_WEBHOOK
    settings.SITE_URL = "https://badiege.test"
    settings.FOUNDER_EMAIL = "fondatrice@exemple.fr"
    settings.FRANCHISE_TVA = True


@pytest.fixture
def stripe_simule(monkeypatch):
    """Remplace l'appel réseau à Stripe et mémorise les paramètres envoyés."""
    appels = []

    def faux_create(**parametres):
        appels.append(parametres)
        return SimpleNamespace(id="cs_test_123", url="https://checkout.stripe.com/c/pay/cs_test_123")

    monkeypatch.setattr(stripe.checkout.Session, "create", faux_create)
    return appels


# ---------------------------------------------------------------------------
# Checkout
# ---------------------------------------------------------------------------


class TestCheckout:
    def test_cree_la_commande_et_la_session(self, client_api, creer_offre, stripe_simule):
        creer_offre(prix_centimes=35900)

        reponse = client_api.post("/api/paiements/checkout/", CORPS_CHECKOUT, format="json")

        assert reponse.status_code == 201
        assert reponse.json() == {"checkout_url": "https://checkout.stripe.com/c/pay/cs_test_123"}
        commande = Commande.objects.get()
        assert commande.statut == Commande.Statut.EN_ATTENTE
        assert commande.montant_centimes == 35900
        assert commande.stripe_session_id == "cs_test_123"
        assert commande.cgv_acceptees_le is not None
        assert commande.execution_immediate_demandee_le is not None

        parametres = stripe_simule[0]
        assert parametres["mode"] == "payment"
        assert parametres["locale"] == "fr"
        assert parametres["customer_email"] == "alex@exemple.fr"
        assert parametres["line_items"][0]["price_data"]["unit_amount"] == 35900
        assert parametres["line_items"][0]["price_data"]["currency"] == "eur"
        assert parametres["metadata"] == {"commande_id": str(commande.pk), "offre_slug": "pack-test"}
        assert parametres["success_url"] == "https://badiege.test/merci?session_id={CHECKOUT_SESSION_ID}"
        assert parametres["cancel_url"] == "https://badiege.test/paiement-annule"
        assert parametres["invoice_creation"]["enabled"] is True
        assert "293 B" in parametres["invoice_creation"]["invoice_data"]["footer"]
        assert parametres["api_key"] == "sk_test_factice"

    def test_le_prix_envoye_par_le_navigateur_est_ignore(self, client_api, creer_offre, stripe_simule):
        creer_offre(prix_centimes=9900)

        client_api.post(
            "/api/paiements/checkout/", {**CORPS_CHECKOUT, "prix_centimes": 1, "montant": 1}, format="json"
        )

        assert stripe_simule[0]["line_items"][0]["price_data"]["unit_amount"] == 9900
        assert Commande.objects.get().montant_centimes == 9900

    @pytest.mark.parametrize(
        "valeurs",
        [
            {"prix_centimes": 0, "achetable_en_ligne": False},  # diagnostic gratuit
            {"categorie": "partenaire", "achetable_en_ligne": False},  # sur devis
            {"publie": False},
        ],
    )
    def test_offre_non_payable_refusee(self, client_api, creer_offre, stripe_simule, valeurs):
        creer_offre(**valeurs)

        reponse = client_api.post("/api/paiements/checkout/", CORPS_CHECKOUT, format="json")

        assert reponse.status_code == 400
        assert stripe_simule == []
        assert Commande.objects.count() == 0

    def test_offre_inconnue_refusee(self, client_api, stripe_simule):
        reponse = client_api.post("/api/paiements/checkout/", CORPS_CHECKOUT, format="json")
        assert reponse.status_code == 400

    @pytest.mark.parametrize("champ", ["cgv_acceptees", "execution_immediate_demandee"])
    def test_cases_obligatoires(self, client_api, creer_offre, stripe_simule, champ):
        creer_offre()

        reponse = client_api.post("/api/paiements/checkout/", {**CORPS_CHECKOUT, champ: False}, format="json")

        assert reponse.status_code == 400
        assert champ in reponse.json()
        assert Commande.objects.count() == 0

    def test_erreur_stripe_annule_la_commande(self, client_api, creer_offre, monkeypatch):
        creer_offre()

        def en_panne(**_):
            raise stripe.APIConnectionError("réseau indisponible")

        monkeypatch.setattr(stripe.checkout.Session, "create", en_panne)

        reponse = client_api.post("/api/paiements/checkout/", CORPS_CHECKOUT, format="json")

        assert reponse.status_code == 502
        assert Commande.objects.get().statut == Commande.Statut.ANNULEE


# ---------------------------------------------------------------------------
# Webhook
# ---------------------------------------------------------------------------


def signer(payload, secret=SECRET_WEBHOOK):
    horodatage = int(time.time())
    signature = hmac.new(secret.encode(), f"{horodatage}.{payload}".encode(), hashlib.sha256).hexdigest()
    return f"t={horodatage},v1={signature}"


def evenement(type_, session, event_id="evt_test_1"):
    return json.dumps({"id": event_id, "object": "event", "type": type_, "data": {"object": session}})


def envoyer_webhook(client, payload, signature=None):
    return client.post(
        "/api/paiements/webhook/",
        data=payload,
        content_type="application/json",
        HTTP_STRIPE_SIGNATURE=signature if signature is not None else signer(payload),
    )


@pytest.fixture
def commande_en_attente(creer_offre):
    from django.utils import timezone

    maintenant = timezone.now()
    return Commande.objects.create(
        offre=creer_offre(),
        nom_client="Alex Martin",
        email_client="alex@exemple.fr",
        montant_centimes=9900,
        stripe_session_id="cs_test_123",
        cgv_acceptees_le=maintenant,
        execution_immediate_demandee_le=maintenant,
    )


def session_payee(commande):
    return {
        "id": "cs_test_123",
        "object": "checkout.session",
        "payment_status": "paid",
        "payment_intent": "pi_test_456",
        "metadata": {"commande_id": str(commande.pk), "offre_slug": "pack-test"},
    }


class TestWebhook:
    def test_signature_invalide_rejetee(self, client, commande_en_attente):
        payload = evenement("checkout.session.completed", session_payee(commande_en_attente))

        reponse = envoyer_webhook(client, payload, signature=signer(payload, secret="whsec_mauvais"))

        assert reponse.status_code == 400
        commande_en_attente.refresh_from_db()
        assert commande_en_attente.statut == Commande.Statut.EN_ATTENTE
        assert EvenementStripe.objects.count() == 0

    def test_signature_absente_rejetee(self, client, commande_en_attente):
        payload = evenement("checkout.session.completed", session_payee(commande_en_attente))
        assert envoyer_webhook(client, payload, signature="").status_code == 400

    def test_session_terminee_marque_la_commande_payee(
        self, client, commande_en_attente, django_capture_on_commit_callbacks
    ):
        payload = evenement("checkout.session.completed", session_payee(commande_en_attente))

        with django_capture_on_commit_callbacks(execute=True):
            reponse = envoyer_webhook(client, payload)

        assert reponse.status_code == 200
        commande_en_attente.refresh_from_db()
        assert commande_en_attente.statut == Commande.Statut.PAYEE
        assert commande_en_attente.payee_le is not None
        assert commande_en_attente.stripe_payment_intent == "pi_test_456"
        destinataires = sorted(m.to[0] for m in mail.outbox)
        assert destinataires == ["alex@exemple.fr", "fondatrice@exemple.fr"]

    def test_meme_evenement_traite_une_seule_fois(
        self, client, commande_en_attente, django_capture_on_commit_callbacks
    ):
        payload = evenement("checkout.session.completed", session_payee(commande_en_attente))

        with django_capture_on_commit_callbacks(execute=True):
            assert envoyer_webhook(client, payload).status_code == 200
            assert envoyer_webhook(client, payload).status_code == 200

        assert EvenementStripe.objects.count() == 1
        assert len(mail.outbox) == 2  # pas de second envoi

    def test_session_expiree_annule_la_commande(self, client, commande_en_attente):
        session = {**session_payee(commande_en_attente), "payment_status": "unpaid", "payment_intent": None}

        envoyer_webhook(client, evenement("checkout.session.expired", session, event_id="evt_exp"))

        commande_en_attente.refresh_from_db()
        assert commande_en_attente.statut == Commande.Statut.ANNULEE

    def test_evenement_non_gere_accepte_sans_effet(self, client, commande_en_attente):
        reponse = envoyer_webhook(client, evenement("customer.created", {"id": "cus_1"}, event_id="evt_autre"))

        assert reponse.status_code == 200
        commande_en_attente.refresh_from_db()
        assert commande_en_attente.statut == Commande.Statut.EN_ATTENTE


# ---------------------------------------------------------------------------
# Page de confirmation
# ---------------------------------------------------------------------------


def test_statut_commande_sans_donnees_personnelles(client_api, commande_en_attente):
    reponse = client_api.get("/api/paiements/commandes/cs_test_123/")

    assert reponse.status_code == 200
    assert reponse.json() == {"offre_nom": "Pack test", "statut": "en_attente"}


def test_statut_commande_inconnue(client_api, db):
    assert client_api.get("/api/paiements/commandes/cs_inconnue/").status_code == 404
