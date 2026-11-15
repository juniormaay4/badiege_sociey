from django.core.exceptions import ValidationError
from django.db import models


class Offre(models.Model):
    class Categorie(models.TextChoices):
        PACK = "pack", "Pack"
        PRESTATION = "prestation", "Prestation individuelle"
        PARTENAIRE = "partenaire", "Offre partenaire"

    class Pole(models.TextChoices):
        STAGE_ALTERNANCE = "stage_alternance", "Stage, alternance, apprentissage"
        PREMIER_EMPLOI = "premier_emploi", "Premier emploi"
        REPRISE_ETUDES = "reprise_etudes", "Reprise d'études et formation"
        TRANSVERSAL = "transversal", "Transversal"

    slug = models.SlugField(unique=True, max_length=80)
    nom = models.CharField(max_length=120)
    categorie = models.CharField(max_length=20, choices=Categorie.choices)
    pole = models.CharField(max_length=30, choices=Pole.choices, default=Pole.TRANSVERSAL)
    description_courte = models.CharField(max_length=300, blank=True)
    inclus = models.JSONField(default=list, blank=True, help_text="Liste de textes : ce que comprend l'offre.")
    nombre_seances = models.PositiveSmallIntegerField(
        null=True, blank=True, help_text="Nombre de séances de suivi incluses (vide si sans objet)."
    )
    prix_centimes = models.PositiveIntegerField(help_text="Prix en centimes d'euro. 0 = gratuit. Ex. : 9900 pour 99 €.")
    prix_a_partir_de = models.BooleanField(default=False, help_text="Afficher « à partir de » devant le prix.")
    achetable_en_ligne = models.BooleanField(default=False, help_text="Paiement possible via Stripe.")
    mise_en_avant = models.BooleanField(default=False)
    ordre = models.PositiveSmallIntegerField(default=0)
    publie = models.BooleanField(default=True)

    class Meta:
        ordering = ["ordre", "nom"]
        verbose_name = "offre"
        verbose_name_plural = "offres"

    def __str__(self):
        return self.nom

    @property
    def est_gratuite(self):
        return self.prix_centimes == 0

    @property
    def peut_etre_payee_en_ligne(self):
        return self.publie and self.achetable_en_ligne and not self.est_gratuite

    def clean(self):
        if not isinstance(self.inclus, list) or not all(isinstance(t, str) for t in self.inclus):
            raise ValidationError({"inclus": "Doit être une liste de textes, ex. [\"CV\", \"Lettre de motivation\"]."})
        if self.achetable_en_ligne and self.est_gratuite:
            raise ValidationError({"achetable_en_ligne": "Une offre gratuite ne passe pas par le paiement en ligne."})
        if self.achetable_en_ligne and self.categorie == self.Categorie.PARTENAIRE:
            raise ValidationError({"achetable_en_ligne": "Les offres partenaires sont sur devis."})


class Fondatrice(models.Model):
    """Fiche unique : on force la clé primaire à 1."""

    nom = models.CharField(max_length=120)
    titre = models.CharField(max_length=200)
    photo = models.ImageField(upload_to="fondatrice/", blank=True)
    texte = models.TextField(help_text="Markdown : *italique*, **gras**, paragraphes séparés par une ligne vide.")
    citation = models.CharField(max_length=300, blank=True)

    class Meta:
        verbose_name = "fondatrice"
        verbose_name_plural = "fondatrice"

    def __str__(self):
        return self.nom

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)


class Temoignage(models.Model):
    prenom = models.CharField(max_length=60)
    contexte = models.CharField(max_length=120, help_text="Ex. : « Étudiante en BTS ».")
    texte = models.TextField()
    publie = models.BooleanField(default=False)
    est_exemple = models.BooleanField(
        default=True,
        help_text="Témoignage fictif d'illustration : affiché avec le badge « Exemple illustratif » "
        "et masqué en production.",
    )
    # Étape 2 : section « Ils ont été accompagnés », remplie avec de vrais témoignages recueillis avec consentement.
    consentement_publication_le = models.DateTimeField(
        null=True,
        blank=True,
        help_text="Date à laquelle la personne a autorisé la publication (obligatoire pour un témoignage réel).",
    )
    ordre = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["ordre", "id"]
        verbose_name = "témoignage"
        verbose_name_plural = "témoignages"

    def __str__(self):
        return f"{self.prenom} ({self.contexte})"

    def clean(self):
        if self.publie and not self.est_exemple and not self.consentement_publication_le:
            raise ValidationError(
                {"consentement_publication_le": "Un témoignage réel ne peut être publié sans consentement daté."}
            )


class Faq(models.Model):
    question = models.CharField(max_length=250)
    reponse = models.TextField()
    ordre = models.PositiveSmallIntegerField(default=0)
    publie = models.BooleanField(default=True)

    class Meta:
        ordering = ["ordre", "id"]
        verbose_name = "question fréquente"
        verbose_name_plural = "FAQ"

    def __str__(self):
        return self.question
