"""Données de départ issues du business plan (tarifs indicatifs de lancement).

Textes provisoires : à faire valider par la cliente (voir docs/CONTENU_A_VALIDER.md).
"""

OFFRES = [
    # ---------- Packs (achetables en ligne) ----------
    {
        "slug": "pack-etudiant",
        "nom": "Pack Étudiant",
        "categorie": "pack",
        "pole": "stage_alternance",
        "description_courte": "L'essentiel pour bien démarrer sa recherche de stage ou d'alternance.",
        "inclus": [
            "Diagnostic personnalisé",
            "CV professionnel",
            "Lettre de motivation",
            "Conseils pour organiser sa recherche de stage ou d'alternance",
        ],
        "nombre_seances": 0,
        "prix_centimes": 9900,
        "achetable_en_ligne": True,
        "ordre": 10,
    },
    {
        "slug": "pack-alternance",
        "nom": "Pack Alternance",
        "categorie": "pack",
        "pole": "stage_alternance",
        "description_courte": "Un accompagnement complet pour construire et mener sa recherche d'alternance.",
        "inclus": [
            "Diagnostic et définition du projet",
            "Optimisation du CV et de la lettre de motivation",
            "Identification d'entreprises cibles",
            "Préparation aux entretiens",
            "Deux séances de suivi",
        ],
        "nombre_seances": 2,
        "prix_centimes": 35900,
        "achetable_en_ligne": True,
        "mise_en_avant": True,
        "ordre": 20,
    },
    {
        "slug": "pack-reussite-professionnelle",
        "nom": "Pack Réussite professionnelle",
        "categorie": "pack",
        "pole": "premier_emploi",
        "description_courte": "Pour les jeunes diplômés qui préparent leur entrée dans la vie professionnelle.",
        "inclus": [
            "Bilan du parcours et des compétences",
            "Définition du projet professionnel",
            "CV et profil LinkedIn",
            "Stratégie de recherche d'emploi",
            "Préparation aux entretiens",
            "Trois séances de suivi personnalisé",
        ],
        "nombre_seances": 3,
        "prix_centimes": 39900,
        "achetable_en_ligne": True,
        "mise_en_avant": True,
        "ordre": 30,
    },
    {
        "slug": "pack-nouvelle-orientation",
        "nom": "Pack Nouvelle orientation",
        "categorie": "pack",
        "pole": "reprise_etudes",
        "description_courte": "Pour reprendre des études ou se réorienter avec un projet clair.",
        "inclus": [
            "Analyse du parcours scolaire",
            "Identification des formations adaptées",
            "Accompagnement dans le choix de l'établissement",
            "Conseils sur les modalités d'inscription",
            "Suivi des démarches",
        ],
        "nombre_seances": 0,
        "prix_centimes": 14900,
        "achetable_en_ligne": True,
        "ordre": 40,
    },
    # ---------- Prestations individuelles ----------
    {
        "slug": "diagnostic",
        "nom": "Diagnostic",
        "categorie": "prestation",
        "pole": "transversal",
        "description_courte": "Un premier échange de 30 minutes pour faire le point sur votre situation et vos besoins.",
        "prix_centimes": 0,
        "achetable_en_ligne": False,
        "ordre": 100,
    },
    {
        "slug": "optimisation-cv",
        "nom": "Optimisation du CV",
        "categorie": "prestation",
        "pole": "transversal",
        "description_courte": "Relecture et amélioration de votre CV pour mettre en valeur votre parcours.",
        "prix_centimes": 3500,
        "achetable_en_ligne": True,
        "ordre": 110,
    },
    {
        "slug": "lettre-de-motivation",
        "nom": "Rédaction d'une lettre de motivation",
        "categorie": "prestation",
        "pole": "transversal",
        "description_courte": "Une lettre structurée et adaptée à l'offre ou à l'établissement visé.",
        "prix_centimes": 2500,
        "achetable_en_ligne": True,
        "ordre": 120,
    },
    {
        "slug": "optimisation-linkedin",
        "nom": "Optimisation du profil LinkedIn",
        "categorie": "prestation",
        "pole": "transversal",
        "description_courte": "Un profil clair et cohérent avec votre projet professionnel.",
        "prix_centimes": 4500,
        "achetable_en_ligne": True,
        "ordre": 130,
    },
    {
        "slug": "simulation-entretien",
        "nom": "Simulation d'entretien d'embauche",
        "categorie": "prestation",
        "pole": "transversal",
        "description_courte": "Une mise en situation suivie de conseils personnalisés.",
        "prix_centimes": 4000,
        "achetable_en_ligne": True,
        "ordre": 140,
    },
    {
        "slug": "conseil-orientation",
        "nom": "Conseil en orientation et reprise d'études",
        "categorie": "prestation",
        "pole": "reprise_etudes",
        "description_courte": "Explorer les formations et les voies possibles pour reprendre un parcours.",
        "prix_centimes": 5000,
        "achetable_en_ligne": True,
        "ordre": 150,
    },
    {
        "slug": "coaching-stage",
        "nom": "Coaching recherche de stage",
        "categorie": "prestation",
        "pole": "stage_alternance",
        "description_courte": "Méthode et outils pour organiser sa recherche de stage.",
        "prix_centimes": 7900,
        "achetable_en_ligne": True,
        "ordre": 160,
    },
    {
        "slug": "coaching-alternance",
        "nom": "Coaching recherche d'alternance",
        "categorie": "prestation",
        "pole": "stage_alternance",
        "description_courte": "Méthode et outils pour trouver une entreprise d'accueil en alternance.",
        "prix_centimes": 9900,
        "achetable_en_ligne": True,
        "ordre": 170,
    },
    {
        "slug": "coaching-premier-emploi",
        "nom": "Coaching recherche du premier emploi",
        "categorie": "prestation",
        "pole": "premier_emploi",
        "description_courte": "Structurer sa recherche et se préparer aux premiers recrutements.",
        "prix_centimes": 9900,
        "achetable_en_ligne": True,
        "ordre": 180,
    },
    # ---------- Partenaires (sur devis) ----------
    {
        "slug": "atelier-collectif",
        "nom": "Atelier collectif de 2 heures",
        "categorie": "partenaire",
        "pole": "transversal",
        "description_courte": "Un atelier de groupe sur un thème défini avec vous (CV, entretien, recherche de stage...).",
        "prix_centimes": 25000,
        "achetable_en_ligne": False,
        "ordre": 200,
    },
    {
        "slug": "intervention-etablissement",
        "nom": "Intervention auprès d'un établissement",
        "categorie": "partenaire",
        "pole": "transversal",
        "description_courte": "Une intervention construite avec l'équipe pédagogique de votre établissement.",
        "prix_centimes": 40000,
        "prix_a_partir_de": True,
        "achetable_en_ligne": False,
        "ordre": 210,
    },
]

FONDATRICE = {
    "nom": "Gracia Ballossath",
    "titre": "Fondatrice du cabinet Badiege Society",
    "citation": "Aucun parcours n'est définitif, chaque jeune mérite une belle opportunité.",
    "texte": """Je suis Gracia Ballossath, fondatrice du cabinet Badiege Society et diplômée en Ressources Humaines.

Mon choix de m'orienter vers les Ressources Humaines repose avant tout sur une conviction profonde : l'humain doit être au cœur de chaque action. C'est un domaine qui correspond pleinement à mes valeurs et à ce qui m'anime : accompagner, écouter, valoriser les talents et contribuer à l'épanouissement de chacun.

À travers Badiege Society, je souhaite mettre mes compétences et mes valeurs au service des jeunes, en leur proposant un accompagnement personnalisé fondé sur l'écoute, le travail, le sens de l'organisation, l'efficience et le développement de la confiance en soi.

Ma mission est de placer l'humain au centre de chaque accompagnement afin de favoriser l'épanouissement et la réussite académique, personnelle et professionnelle des jeunes. Je suis convaincue que chaque étudiant, chaque jeune mérite de bénéficier des mêmes chances d'accéder au monde professionnel, quels que soient son parcours, son expérience ou son niveau de préparation.

C'est à partir d'un constat que ce projet a pris tout son sens : de nombreuses opportunités professionnelles existent, mais les jeunes ne disposent pas toujours des informations, des outils ou des méthodes nécessaires pour y accéder. Le manque d'expérience, l'absence de réseau ou un parcours académique atypique ne devraient jamais constituer des obstacles à leur avenir professionnel.

C'est cette réalité qui a été le véritable déclic dans la création de Badiege Society (« Aucun parcours n'est définitif, chaque jeune mérite une belle opportunité. »).

J'ai souhaité créer un cabinet pour la jeunesse, en leur donnant les moyens de mieux se préparer, de valoriser leur potentiel et de saisir les opportunités qui s'offrent à eux.

Mon ambition est de leur transmettre des outils concrets, des techniques adaptées et un accompagnement de qualité pour leur permettre d'aborder le marché du travail avec davantage de confiance, de préparation et de sérénité.

*Avec Badiege Society, mon engagement est simple : révéler le potentiel de chaque jeune, renforcer sa confiance et lui donner les clés pour construire son avenir professionnel.*""",
}

# Exemples ILLUSTRATIFS : jamais présentés comme des avis réels (badge obligatoire, masqués en production).
TEMOIGNAGES_EXEMPLES = [
    {
        "prenom": "Camille",
        "contexte": "Étudiante en BTS",
        "texte": "J'avais du mal à présenter mon parcours. Les séances m'ont aidée à clarifier mon projet "
        "et à retravailler mon CV avec méthode.",
        "ordre": 10,
    },
    {
        "prenom": "Yanis",
        "contexte": "Jeune diplômé",
        "texte": "J'ai apprécié l'écoute et les conseils concrets pour préparer mes entretiens. "
        "Je me sens plus à l'aise pour parler de mes compétences.",
        "ordre": 20,
    },
    {
        "prenom": "Inès",
        "contexte": "En reprise d'études",
        "texte": "Après une pause dans mes études, j'avais besoin d'y voir clair. L'accompagnement m'a permis "
        "d'explorer des formations adaptées à mon projet.",
        "ordre": 30,
    },
]

FAQ = [
    {
        "question": "À qui s'adresse l'accompagnement ?",
        "reponse": "Aux jeunes qui cherchent un stage, une alternance ou un apprentissage (étudiants en BTS, BUT, "
        "licence, master ou école spécialisée), aux jeunes diplômés à la recherche d'un premier emploi, et aux "
        "jeunes qui souhaitent reprendre des études, se former ou se réorienter.",
        "ordre": 10,
    },
    {
        "question": "Comment se déroule le diagnostic gratuit ?",
        "reponse": "Le diagnostic est un premier échange gratuit de 30 minutes. Il permet de faire le point sur "
        "votre situation, vos objectifs et vos besoins, puis de vous orienter vers l'accompagnement le plus adapté. "
        "Vous le réservez directement depuis le site ; il ne vous engage à rien.",
        "ordre": 20,
    },
    {
        "question": "Quelle différence entre les packs et les prestations individuelles ?",
        "reponse": "Une prestation individuelle répond à un besoin précis (un CV, une lettre, une simulation "
        "d'entretien...). Un pack regroupe plusieurs prestations autour d'un objectif (stage, alternance, premier "
        "emploi ou nouvelle orientation) et peut inclure des séances de suivi. Le diagnostic gratuit aide à choisir.",
        "ordre": 30,
    },
    {
        "question": "L'accompagnement garantit-il un stage, une alternance ou un emploi ?",
        "reponse": "Non. Le cabinet s'engage sur une obligation de moyens, pas de résultat : la décision de "
        "recrutement ou d'admission appartient toujours à l'entreprise ou à l'établissement. Ce que nous vous "
        "apportons : des séances personnalisées, des outils (CV, lettre, profil LinkedIn), une méthode de recherche, "
        "une préparation aux entretiens et un suivi selon la formule choisie.",
        "ordre": 40,
    },
    {
        "question": "Comment se déroule le paiement ?",
        "reponse": "Depuis la page Tarifs, vous choisissez votre formule et réglez en ligne sur la page sécurisée de "
        "notre prestataire de paiement Stripe. Vos données bancaires ne transitent pas par nos serveurs. Vous "
        "recevez une confirmation par e-mail ainsi qu'une facture. Les offres pour les établissements sont sur devis.",
        "ordre": 50,
    },
    {
        "question": "Comment contacter le cabinet ?",
        "reponse": "Par le formulaire de la page Contact. Pour un premier échange, vous pouvez aussi réserver "
        "directement votre diagnostic gratuit.",
        "ordre": 60,
    },
]
