from rest_framework import serializers

from .models import Commande


class CheckoutEntreeSerializer(serializers.Serializer):
    offre_slug = serializers.SlugField(max_length=80)
    nom = serializers.CharField(max_length=120, trim_whitespace=True)
    email = serializers.EmailField()
    cgv_acceptees = serializers.BooleanField()
    execution_immediate_demandee = serializers.BooleanField()

    def validate_cgv_acceptees(self, valeur):
        if valeur is not True:
            raise serializers.ValidationError("Vous devez accepter les conditions générales de vente.")
        return valeur

    def validate_execution_immediate_demandee(self, valeur):
        if valeur is not True:
            raise serializers.ValidationError(
                "Merci de confirmer votre demande d'exécution immédiate et la prise de connaissance "
                "du droit de rétractation."
            )
        return valeur


class CommandeStatutSerializer(serializers.ModelSerializer):
    """Uniquement ce dont la page /merci a besoin : aucune donnée personnelle."""

    offre_nom = serializers.CharField(source="offre.nom")

    class Meta:
        model = Commande
        fields = ["offre_nom", "statut"]
