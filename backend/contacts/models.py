from django.db import models


class Contact(models.Model):
    nom = models.CharField(max_length=120)
    email = models.EmailField()
    sujet = models.CharField(max_length=150)
    message = models.TextField(max_length=5000)
    consentement_le = models.DateTimeField(help_text="Date d'acceptation du traitement des données.")
    cree_le = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-cree_le"]
        verbose_name = "message de contact"
        verbose_name_plural = "messages de contact"

    def __str__(self):
        return f"{self.sujet} ({self.nom})"
