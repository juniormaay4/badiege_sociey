from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Contact",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("nom", models.CharField(max_length=120)),
                ("email", models.EmailField(max_length=254)),
                ("sujet", models.CharField(max_length=150)),
                ("message", models.TextField(max_length=5000)),
                (
                    "consentement_le",
                    models.DateTimeField(help_text="Date d'acceptation du traitement des données."),
                ),
                ("cree_le", models.DateTimeField(auto_now_add=True)),
            ],
            options={
                "verbose_name": "message de contact",
                "verbose_name_plural": "messages de contact",
                "ordering": ["-cree_le"],
            },
        ),
    ]
