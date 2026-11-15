from django.db import models

from contenus.models import Offre


class Commande(models.Model):
    class Statut(models.TextChoices):
        EN_ATTENTE = "en_attente", "En attente de paiement"
        PAYEE = "payee", "Payée"
        ANNULEE = "annulee", "Annulée"
        REMBOURSEE = "remboursee", "Remboursée"

    offre = models.ForeignKey(Offre, on_delete=models.PROTECT, related_name="commandes")
    nom_client = models.CharField(max_length=120)
    # Clé du lien avec l'Étape 2 : servira à créer le Dossier et le compte du client.
    email_client = models.EmailField(db_index=True)
    montant_centimes = models.PositiveIntegerField(help_text="Copie du prix au moment de la commande.")
    statut = models.CharField(max_length=20, choices=Statut.choices, default=Statut.EN_ATTENTE)
    stripe_session_id = models.CharField(max_length=255, unique=True, null=True, blank=True)
    stripe_payment_intent = models.CharField(max_length=255, blank=True)
    cgv_acceptees_le = models.DateTimeField()
    # Demande expresse d'exécution avant la fin du délai de rétractation (art. L221-25 du Code de la consommation).
    execution_immediate_demandee_le = models.DateTimeField()
    cree_le = models.DateTimeField(auto_now_add=True)
    payee_le = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-cree_le"]
        verbose_name = "commande"
        verbose_name_plural = "commandes"

    def __str__(self):
        return f"Commande n°{self.pk} : {self.offre} ({self.get_statut_display()})"


class EvenementStripe(models.Model):
    """Journal des événements Stripe déjà traités : rend le webhook idempotent."""

    stripe_event_id = models.CharField(max_length=255, unique=True)
    type = models.CharField(max_length=100)
    traite_le = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-traite_le"]
        verbose_name = "événement Stripe"
        verbose_name_plural = "événements Stripe"

    def __str__(self):
        return f"{self.type} ({self.stripe_event_id})"
