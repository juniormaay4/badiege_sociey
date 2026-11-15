import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = [
        ("contenus", "0001_initial"),
    ]

    operations = [
        migrations.CreateModel(
            name="Commande",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("nom_client", models.CharField(max_length=120)),
                ("email_client", models.EmailField(db_index=True, max_length=254)),
                (
                    "montant_centimes",
                    models.PositiveIntegerField(help_text="Copie du prix au moment de la commande."),
                ),
                (
                    "statut",
                    models.CharField(
                        choices=[
                            ("en_attente", "En attente de paiement"),
                            ("payee", "Payée"),
                            ("annulee", "Annulée"),
                            ("remboursee", "Remboursée"),
                        ],
                        default="en_attente",
                        max_length=20,
                    ),
                ),
                ("stripe_session_id", models.CharField(blank=True, max_length=255, null=True, unique=True)),
                ("stripe_payment_intent", models.CharField(blank=True, max_length=255)),
                ("cgv_acceptees_le", models.DateTimeField()),
                ("execution_immediate_demandee_le", models.DateTimeField()),
                ("cree_le", models.DateTimeField(auto_now_add=True)),
                ("payee_le", models.DateTimeField(blank=True, null=True)),
                (
                    "offre",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.PROTECT,
                        related_name="commandes",
                        to="contenus.offre",
                    ),
                ),
            ],
            options={"verbose_name": "commande", "verbose_name_plural": "commandes", "ordering": ["-cree_le"]},
        ),
        migrations.CreateModel(
            name="EvenementStripe",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("stripe_event_id", models.CharField(max_length=255, unique=True)),
                ("type", models.CharField(max_length=100)),
                ("traite_le", models.DateTimeField(auto_now_add=True)),
            ],
            options={
                "verbose_name": "événement Stripe",
                "verbose_name_plural": "événements Stripe",
                "ordering": ["-traite_le"],
            },
        ),
    ]
