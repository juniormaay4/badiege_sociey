import pytest
from django.core import mail

from contacts.models import Contact

pytestmark = pytest.mark.django_db

DONNEES_VALIDES = {
    "nom": "Alex Martin",
    "email": "alex@exemple.fr",
    "sujet": "Question sur le Pack Alternance",
    "message": "Bonjour, je voudrais en savoir plus sur le pack.",
    "consentement": True,
}


@pytest.fixture(autouse=True)
def email_fondatrice(settings):
    settings.FOUNDER_EMAIL = "fondatrice@exemple.fr"


def test_message_valide_enregistre_et_notifie(client_api):
    reponse = client_api.post("/api/contacts/", DONNEES_VALIDES, format="json")

    assert reponse.status_code == 201
    contact = Contact.objects.get()
    assert contact.email == "alex@exemple.fr"
    assert contact.consentement_le is not None
    assert len(mail.outbox) == 1
    assert mail.outbox[0].to == ["fondatrice@exemple.fr"]


def test_champ_piege_rempli_rien_enregistre(client_api):
    reponse = client_api.post(
        "/api/contacts/", {**DONNEES_VALIDES, "site_web": "http://spam.example"}, format="json"
    )

    assert reponse.status_code == 201  # le robot ne doit pas savoir qu'il est détecté
    assert Contact.objects.count() == 0
    assert len(mail.outbox) == 0


@pytest.mark.parametrize(
    "modification, champ",
    [
        ({"consentement": False}, "consentement"),
        ({"email": "pas-un-email"}, "email"),
        ({"message": "court"}, "message"),
        ({"nom": ""}, "nom"),
    ],
)
def test_validation(client_api, modification, champ):
    reponse = client_api.post("/api/contacts/", {**DONNEES_VALIDES, **modification}, format="json")

    assert reponse.status_code == 400
    assert champ in reponse.json()
    assert Contact.objects.count() == 0


def test_limitation_de_debit(client_api):
    for _ in range(5):
        assert client_api.post("/api/contacts/", DONNEES_VALIDES, format="json").status_code == 201

    assert client_api.post("/api/contacts/", DONNEES_VALIDES, format="json").status_code == 429
