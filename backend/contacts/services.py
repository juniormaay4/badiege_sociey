import logging

from django.conf import settings
from django.core.mail import send_mail
from django.utils import timezone

from .models import Contact

logger = logging.getLogger(__name__)


def enregistrer_contact(*, nom, email, sujet, message):
    contact = Contact.objects.create(
        nom=nom, email=email, sujet=sujet, message=message, consentement_le=timezone.now()
    )
    notifier_fondatrice(contact)
    return contact


def notifier_fondatrice(contact):
    if not settings.FOUNDER_EMAIL:
        logger.warning("FOUNDER_EMAIL non défini : notification du contact %s non envoyée.", contact.pk)
        return
    try:
        send_mail(
            subject=f"[Site] Nouveau message : {contact.sujet}",
            message=(
                f"Nom : {contact.nom}\n"
                f"E-mail : {contact.email}\n"
                f"Sujet : {contact.sujet}\n\n"
                f"{contact.message}\n"
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.FOUNDER_EMAIL],
        )
    except Exception:
        # Le message est enregistré en base : on ne fait pas échouer la requête pour un souci SMTP.
        logger.exception("Échec de l'envoi de la notification pour le contact %s.", contact.pk)
