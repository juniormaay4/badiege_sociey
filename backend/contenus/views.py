from django.conf import settings
from django.http import Http404
from rest_framework import generics

from .models import Faq, Fondatrice, Offre, Temoignage
from .serializers import FaqSerializer, FondatriceSerializer, OffreSerializer, TemoignageSerializer


class OffreListe(generics.ListAPIView):
    serializer_class = OffreSerializer
    queryset = Offre.objects.filter(publie=True)


class FondatriceDetail(generics.RetrieveAPIView):
    serializer_class = FondatriceSerializer

    def get_object(self):
        fondatrice = Fondatrice.objects.first()
        if fondatrice is None:
            raise Http404
        return fondatrice


class TemoignageListe(generics.ListAPIView):
    serializer_class = TemoignageSerializer

    def get_queryset(self):
        temoignages = Temoignage.objects.filter(publie=True)
        if not settings.AFFICHER_TEMOIGNAGES_EXEMPLES:
            temoignages = temoignages.filter(est_exemple=False)
        return temoignages


class FaqListe(generics.ListAPIView):
    serializer_class = FaqSerializer
    queryset = Faq.objects.filter(publie=True)
