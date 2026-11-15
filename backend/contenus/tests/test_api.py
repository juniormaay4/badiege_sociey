import pytest
from django.core.management import call_command

from contenus.models import Faq, Fondatrice, Offre, Temoignage

pytestmark = pytest.mark.django_db


class TestOffres:
    def test_renvoie_seulement_les_offres_publiees_triees(self, client_api, creer_offre):
        creer_offre(slug="b", nom="B", ordre=2)
        creer_offre(slug="a", nom="A", ordre=1)
        creer_offre(slug="cachee", nom="Cachée", publie=False)

        reponse = client_api.get("/api/offres/")

        assert reponse.status_code == 200
        assert [o["slug"] for o in reponse.json()] == ["a", "b"]

    def test_expose_les_champs_utiles_au_front(self, client_api, creer_offre):
        creer_offre(inclus=["CV", "Lettre"], nombre_seances=2)

        offre = client_api.get("/api/offres/").json()[0]

        assert offre["prix_centimes"] == 9900
        assert offre["inclus"] == ["CV", "Lettre"]
        assert offre["est_gratuite"] is False
        assert offre["categorie"] == "pack"


class TestFondatrice:
    def test_404_si_aucune_fiche(self, client_api):
        assert client_api.get("/api/fondatrice/").status_code == 404

    def test_rend_le_markdown_et_echappe_le_html(self, client_api):
        Fondatrice(nom="G", titre="T", texte="Bonjour *monde*\n\n<script>alert(1)</script>").save()

        donnees = client_api.get("/api/fondatrice/").json()

        assert "<em>monde</em>" in donnees["texte_html"]
        assert "<script>" not in donnees["texte_html"]
        assert donnees["photo"] is None

    def test_une_seule_instance(self):
        Fondatrice(nom="A", titre="T", texte="x").save()
        Fondatrice(nom="B", titre="T", texte="y").save()
        assert Fondatrice.objects.count() == 1


class TestTemoignages:
    def _creer(self):
        Temoignage.objects.create(prenom="Exemple", contexte="BTS", texte="x", publie=True, est_exemple=True)
        Temoignage.objects.create(prenom="Reel", contexte="BTS", texte="y", publie=True, est_exemple=False)
        Temoignage.objects.create(prenom="Brouillon", contexte="BTS", texte="z", publie=False, est_exemple=False)

    def test_exemples_masques_quand_desactives(self, client_api, settings):
        settings.AFFICHER_TEMOIGNAGES_EXEMPLES = False
        self._creer()

        prenoms = [t["prenom"] for t in client_api.get("/api/temoignages/").json()]

        assert prenoms == ["Reel"]

    def test_exemples_visibles_et_signales_quand_actives(self, client_api, settings):
        settings.AFFICHER_TEMOIGNAGES_EXEMPLES = True
        self._creer()

        donnees = client_api.get("/api/temoignages/").json()

        assert {t["prenom"]: t["est_exemple"] for t in donnees} == {"Exemple": True, "Reel": False}

    def test_valeur_par_defaut_est_exemple(self):
        assert Temoignage(prenom="A", contexte="B", texte="C").est_exemple is True


def test_faq_publiee_uniquement(client_api):
    Faq.objects.create(question="Visible ?", reponse="Oui", ordre=1)
    Faq.objects.create(question="Cachée ?", reponse="Non", publie=False)

    assert [q["question"] for q in client_api.get("/api/faq/").json()] == ["Visible ?"]


def test_seed_demo_est_idempotent():
    call_command("seed_demo")
    Offre.objects.filter(slug="pack-etudiant").update(prix_centimes=12300)  # modification faite dans l'admin
    call_command("seed_demo")

    assert Offre.objects.count() == 15
    assert Offre.objects.get(slug="pack-etudiant").prix_centimes == 12300
    assert Fondatrice.objects.count() == 1
    assert Temoignage.objects.filter(est_exemple=True).count() == 3
    assert Faq.objects.count() == 6
    assert set(Offre.objects.filter(mise_en_avant=True).values_list("slug", flat=True)) == {
        "pack-alternance",
        "pack-reussite-professionnelle",
    }
    assert not Offre.objects.get(slug="diagnostic").achetable_en_ligne
