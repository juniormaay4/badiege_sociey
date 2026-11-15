from rest_framework import serializers


class ContactEntreeSerializer(serializers.Serializer):
    nom = serializers.CharField(max_length=120, trim_whitespace=True)
    email = serializers.EmailField()
    sujet = serializers.CharField(max_length=150, trim_whitespace=True)
    message = serializers.CharField(min_length=10, max_length=5000, trim_whitespace=True)
    consentement = serializers.BooleanField()
    # Champ piège : caché aux humains, rempli par les robots.
    site_web = serializers.CharField(required=False, allow_blank=True, default="")

    def validate_consentement(self, valeur):
        if valeur is not True:
            raise serializers.ValidationError("Votre accord est nécessaire pour traiter votre demande.")
        return valeur
