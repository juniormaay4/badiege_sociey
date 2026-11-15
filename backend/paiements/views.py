from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from . import services
from .models import Commande
from .serializers import CheckoutEntreeSerializer, CommandeStatutSerializer


class Checkout(APIView):
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "checkout"

    def post(self, request):
        entree = CheckoutEntreeSerializer(data=request.data)
        entree.is_valid(raise_exception=True)
        donnees = entree.validated_data
        try:
            url = services.creer_session_paiement(
                offre_slug=donnees["offre_slug"], nom=donnees["nom"], email=donnees["email"]
            )
        except services.OffreNonPayable:
            return Response(
                {"detail": "Cette offre ne peut pas être réglée en ligne."}, status=status.HTTP_400_BAD_REQUEST
            )
        except services.ErreurPaiement:
            return Response(
                {"detail": "Le paiement est momentanément indisponible. Merci de réessayer plus tard."},
                status=status.HTTP_502_BAD_GATEWAY,
            )
        return Response({"checkout_url": url}, status=status.HTTP_201_CREATED)


class CommandeStatut(generics.RetrieveAPIView):
    serializer_class = CommandeStatutSerializer

    def get_object(self):
        return get_object_or_404(Commande.objects.select_related("offre"), stripe_session_id=self.kwargs["session_id"])


@csrf_exempt
@require_POST
def webhook_stripe(request):
    try:
        evenement = services.lire_evenement(request.body, request.headers.get("Stripe-Signature"))
    except services.SignatureInvalide:
        return HttpResponse(status=400)
    services.traiter_evenement(evenement)
    return HttpResponse(status=200)
