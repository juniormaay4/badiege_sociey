from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Offre",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("slug", models.SlugField(max_length=80, unique=True)),
                ("nom", models.CharField(max_length=120)),
                (
                    "categorie",
                    models.CharField(
                        choices=[
                            ("pack", "Pack"),
                            ("prestation", "Prestation individuelle"),
                            ("partenaire", "Offre partenaire"),
                        ],
                        max_length=20,
                    ),
                ),
                (
                    "pole",
                    models.CharField(
                        choices=[
                            ("stage_alternance", "Stage, alternance, apprentissage"),
                            ("premier_emploi", "Premier emploi"),
                            ("reprise_etudes", "Reprise d'études et formation"),
                            ("transversal", "Transversal"),
                        ],
                        default="transversal",
                        max_length=30,
                    ),
                ),
                ("description_courte", models.CharField(blank=True, max_length=300)),
                (
                    "inclus",
                    models.JSONField(blank=True, default=list, help_text="Liste de textes : ce que comprend l'offre."),
                ),
                (
                    "nombre_seances",
                    models.PositiveSmallIntegerField(
                        blank=True, help_text="Nombre de séances de suivi incluses (vide si sans objet).", null=True
                    ),
                ),
                (
                    "prix_centimes",
                    models.PositiveIntegerField(
                        help_text="Prix en centimes d'euro. 0 = gratuit. Ex. : 9900 pour 99 €."
                    ),
                ),
                (
                    "prix_a_partir_de",
                    models.BooleanField(default=False, help_text="Afficher « à partir de » devant le prix."),
                ),
                (
                    "achetable_en_ligne",
                    models.BooleanField(default=False, help_text="Paiement possible via Stripe."),
                ),
                ("mise_en_avant", models.BooleanField(default=False)),
                ("ordre", models.PositiveSmallIntegerField(default=0)),
                ("publie", models.BooleanField(default=True)),
            ],
            options={"verbose_name": "offre", "verbose_name_plural": "offres", "ordering": ["ordre", "nom"]},
        ),
        migrations.CreateModel(
            name="Fondatrice",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("nom", models.CharField(max_length=120)),
                ("titre", models.CharField(max_length=200)),
                ("photo", models.ImageField(blank=True, upload_to="fondatrice/")),
                (
                    "texte",
                    models.TextField(
                        help_text="Markdown : *italique*, **gras**, paragraphes séparés par une ligne vide."
                    ),
                ),
                ("citation", models.CharField(blank=True, max_length=300)),
            ],
            options={"verbose_name": "fondatrice", "verbose_name_plural": "fondatrice"},
        ),
        migrations.CreateModel(
            name="Temoignage",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("prenom", models.CharField(max_length=60)),
                ("contexte", models.CharField(help_text="Ex. : « Étudiante en BTS ».", max_length=120)),
                ("texte", models.TextField()),
                ("publie", models.BooleanField(default=False)),
                (
                    "est_exemple",
                    models.BooleanField(
                        default=True,
                        help_text="Témoignage fictif d'illustration : affiché avec le badge « Exemple illustratif » "
                        "et masqué en production.",
                    ),
                ),
                (
                    "consentement_publication_le",
                    models.DateTimeField(
                        blank=True,
                        help_text="Date à laquelle la personne a autorisé la publication "
                        "(obligatoire pour un témoignage réel).",
                        null=True,
                    ),
                ),
                ("ordre", models.PositiveSmallIntegerField(default=0)),
            ],
            options={
                "verbose_name": "témoignage",
                "verbose_name_plural": "témoignages",
                "ordering": ["ordre", "id"],
            },
        ),
        migrations.CreateModel(
            name="Faq",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("question", models.CharField(max_length=250)),
                ("reponse", models.TextField()),
                ("ordre", models.PositiveSmallIntegerField(default=0)),
                ("publie", models.BooleanField(default=True)),
            ],
            options={
                "verbose_name": "question fréquente",
                "verbose_name_plural": "FAQ",
                "ordering": ["ordre", "id"],
            },
        ),
    ]
