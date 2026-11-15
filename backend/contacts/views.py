from rest_framework import status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .serializers import ContactEntreeSerializer
from .services import enregistrer_contact


class ContactCreation(APIView):
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    def post(self, request):
        entree = ContactEntreeSerializer(data=request.data)
        entree.is_valid(raise_exception=True)
        donnees = entree.validated_data

        # Robot détecté : on répond comme si tout allait bien, sans rien enregistrer.
        if donnees["site_web"]:
            return Response({"ok": True}, status=status.HTTP_201_CREATED)

        enregistrer_contact(
            nom=donnees["nom"], email=donnees["email"], sujet=donnees["sujet"], message=donnees["message"]
        )
        return Response({"ok": True}, status=status.HTTP_201_CREATED)
