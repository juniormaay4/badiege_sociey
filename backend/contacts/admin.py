from django.contrib import admin

from .models import Contact


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ("cree_le", "nom", "email", "sujet")
    list_filter = ("sujet",)
    search_fields = ("nom", "email", "sujet", "message")
    readonly_fields = ("nom", "email", "sujet", "message", "consentement_le", "cree_le")
    date_hierarchy = "cree_le"

    def has_add_permission(self, request):
        return False
