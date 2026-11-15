from django.core.management.base import BaseCommand
from django.db import transaction

from contenus.donnees_depart import FAQ, FONDATRICE, OFFRES, TEMOIGNAGES_EXEMPLES
from contenus.models import Faq, Fondatrice, Offre, Temoignage


class Command(BaseCommand):
    help = (
        "Charge les données de départ (offres, fondatrice, témoignages d'exemple, FAQ). "
        "Idempotent : ne crée pas de doublon et ne modifie pas ce que la cliente a déjà changé, "
        "sauf avec --reinitialiser."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--reinitialiser",
            action="store_true",
            help="Réécrit les offres et la fondatrice avec les valeurs de départ (écrase les modifications de l'admin).",
        )

    @transaction.atomic
    def handle(self, *args, reinitialiser=False, **options):
        creees = 0
        for donnees in OFFRES:
            valeurs = {k: v for k, v in donnees.items() if k != "slug"}
            if reinitialiser:
                _, cree = Offre.objects.update_or_create(slug=donnees["slug"], defaults=valeurs)
            else:
                _, cree = Offre.objects.get_or_create(slug=donnees["slug"], defaults=valeurs)
            creees += cree
        self.stdout.write(f"Offres : {creees} créée(s), {len(OFFRES) - creees} déjà présente(s).")

        if reinitialiser or not Fondatrice.objects.exists():
            Fondatrice(**FONDATRICE).save()
            self.stdout.write("Fondatrice : fiche chargée.")
        else:
            self.stdout.write("Fondatrice : fiche déjà présente, inchangée.")

        for donnees in TEMOIGNAGES_EXEMPLES:
            Temoignage.objects.get_or_create(
                prenom=donnees["prenom"],
                contexte=donnees["contexte"],
                est_exemple=True,
                defaults={"texte": donnees["texte"], "ordre": donnees["ordre"], "publie": True},
            )
        self.stdout.write("Témoignages d'exemple : OK.")

        for donnees in FAQ:
            Faq.objects.get_or_create(
                question=donnees["question"], defaults={"reponse": donnees["reponse"], "ordre": donnees["ordre"]}
            )
        self.stdout.write(self.style.SUCCESS("Données de départ chargées."))
