from django.contrib import admin

from .models import Commande, EvenementStripe


@admin.register(Commande)
class CommandeAdmin(admin.ModelAdmin):
    list_display = ("id", "cree_le", "offre", "nom_client", "email_client", "montant_euros", "statut", "payee_le")
    list_filter = ("statut", "offre")
    search_fields = ("nom_client", "email_client", "stripe_session_id", "stripe_payment_intent")
    date_hierarchy = "cree_le"
    # Lecture seule sauf le statut (ex. passer à « remboursée » après un remboursement fait dans Stripe).
    readonly_fields = (
        "offre",
        "nom_client",
        "email_client",
        "montant_centimes",
        "stripe_session_id",
        "stripe_payment_intent",
        "cgv_acceptees_le",
        "execution_immediate_demandee_le",
        "cree_le",
        "payee_le",
    )

    @admin.display(description="Montant")
    def montant_euros(self, obj):
        return f"{obj.montant_centimes / 100:.2f} €".replace(".", ",")

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(EvenementStripe)
class EvenementStripeAdmin(admin.ModelAdmin):
    list_display = ("traite_le", "type", "stripe_event_id")
    list_filter = ("type",)
    search_fields = ("stripe_event_id",)
    readonly_fields = ("stripe_event_id", "type", "traite_le")

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False
