import pytest
from django.core.cache import cache
from rest_framework.test import APIClient


@pytest.fixture(autouse=True)
def vider_cache():
    # La limitation de débit stocke ses compteurs dans le cache : on repart de zéro à chaque test.
    cache.clear()
    yield
    cache.clear()


@pytest.fixture
def client_api():
    return APIClient()


@pytest.fixture
def creer_offre(db):
    from contenus.models import Offre

    def _creer(**valeurs):
        donnees = {
            "slug": "pack-test",
            "nom": "Pack test",
            "categorie": Offre.Categorie.PACK,
            "pole": Offre.Pole.STAGE_ALTERNANCE,
            "prix_centimes": 9900,
            "achetable_en_ligne": True,
            "publie": True,
        }
        donnees.update(valeurs)
        return Offre.objects.create(**donnees)

    return _creer
