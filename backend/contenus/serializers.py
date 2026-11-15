import html

import markdown
from rest_framework import serializers

from .models import Faq, Fondatrice, Offre, Temoignage


class OffreSerializer(serializers.ModelSerializer):
    est_gratuite = serializers.BooleanField(read_only=True)

    class Meta:
        model = Offre
        fields = [
            "slug",
            "nom",
            "categorie",
            "pole",
            "description_courte",
            "inclus",
            "nombre_seances",
            "prix_centimes",
            "prix_a_partir_de",
            "achetable_en_ligne",
            "mise_en_avant",
            "est_gratuite",
            "ordre",
        ]


class FondatriceSerializer(serializers.ModelSerializer):
    texte_html = serializers.SerializerMethodField()
    photo = serializers.SerializerMethodField()

    class Meta:
        model = Fondatrice
        fields = ["nom", "titre", "photo", "texte", "texte_html", "citation"]

    def get_texte_html(self, obj):
        # On échappe d'abord le HTML saisi, puis on n'interprète que le Markdown.
        return markdown.markdown(html.escape(obj.texte, quote=False), output_format="html")

    def get_photo(self, obj):
        # Chemin relatif (/media/...) : le front le préfixe avec l'URL publique de l'API.
        return obj.photo.url if obj.photo else None


class TemoignageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Temoignage
        fields = ["id", "prenom", "contexte", "texte", "est_exemple"]


class FaqSerializer(serializers.ModelSerializer):
    class Meta:
        model = Faq
        fields = ["id", "question", "reponse"]
