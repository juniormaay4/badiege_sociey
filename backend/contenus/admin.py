from django.contrib import admin

from .models import Faq, Fondatrice, Offre, Temoignage


@admin.register(Offre)
class OffreAdmin(admin.ModelAdmin):
    list_display = ("nom", "categorie", "pole", "prix_euros", "achetable_en_ligne", "mise_en_avant", "publie", "ordre")
    list_filter = ("categorie", "pole", "publie", "achetable_en_ligne", "mise_en_avant")
    list_editable = ("ordre", "publie", "mise_en_avant")
    search_fields = ("nom", "slug", "description_courte")
    prepopulated_fields = {"slug": ("nom",)}

    @admin.display(description="Prix")
    def prix_euros(self, obj):
        if obj.est_gratuite:
            return "Gratuit"
        prefixe = "à partir de " if obj.prix_a_partir_de else ""
        return f"{prefixe}{obj.prix_centimes / 100:.2f} €".replace(".", ",")


@admin.register(Fondatrice)
class FondatriceAdmin(admin.ModelAdmin):
    list_display = ("nom", "titre")

    def has_add_permission(self, request):
        return not Fondatrice.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Temoignage)
class TemoignageAdmin(admin.ModelAdmin):
    list_display = ("prenom", "contexte", "est_exemple", "publie", "consentement_publication_le", "ordre")
    list_filter = ("est_exemple", "publie")
    list_editable = ("publie", "ordre")
    search_fields = ("prenom", "contexte", "texte")


@admin.register(Faq)
class FaqAdmin(admin.ModelAdmin):
    list_display = ("question", "publie", "ordre")
    list_filter = ("publie",)
    list_editable = ("publie", "ordre")
    search_fields = ("question", "reponse")
