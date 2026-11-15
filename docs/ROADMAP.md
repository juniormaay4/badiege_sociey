# Feuille de route

## Étape 1 : site vitrine avec souscription

| Jalon | Contenu | Code | Vérifié en local |
|---|---|---|---|
| 0 | Cadrage : git, `CLAUDE.md`, `docs/`, squelette | ✅ | ✅ |
| 1 | Backend de base : Django, PostgreSQL (Docker), modèles, admin, migrations, `seed_demo` | ✅ | ⬜ |
| 2 | API de lecture (offres, fondatrice, témoignages, FAQ) + contact + tests | ✅ | ⬜ |
| 3 | Paiement Stripe : checkout, webhook idempotent, e-mails + tests (Stripe simulé) | ✅ | ⬜ |
| 4 | Front, base : Next.js, thème, `Logo`, header, footer, `lib/api.ts` | ✅ | ⬜ |
| 5 | Front, pages dynamiques + souscription + `/merci` + `/paiement-annule` | ✅ | ⬜ |
| 6 | Légal (squelettes), SEO (metadata, sitemap, robots, JSON-LD), accessibilité | ✅ | ⬜ |
| 7 | Passation : README, ROADMAP, CONTENU_A_VALIDER | ✅ | ⬜ |

> **Important** : le code a été écrit dans un environnement **sans accès aux registres de paquets** (pip/npm). La syntaxe Python, le lint Python (ruff) et la cohérence des types TypeScript ont été vérifiés, mais **ni `pytest` ni `next build` n'ont encore tourné**. La colonne « Vérifié en local » se coche après `make test` et une recette manuelle.

### Recette à faire en local (prochaine session)

- [ ] `make env build up migrate seed` sans erreur
- [ ] `make makemigrations` ne génère **aucune** nouvelle migration (les migrations initiales ont été écrites à la main)
- [ ] `make test` au vert (backend + typecheck + lint front) ; générer et commiter `frontend/package-lock.json`
- [ ] Admin : modifier un prix → visible sur `/tarifs` en moins de 60 s
- [ ] Parcours complet avec `make stripe` et la carte de test `4242 4242 4242 4242` : commande `payee`, deux e-mails dans la console
- [ ] Annulation sur la page Stripe → `/paiement-annule`
- [ ] Formulaire de contact : succès, erreurs de validation, limitation (6ᵉ envoi dans l'heure → message d'attente)
- [ ] Navigation au clavier : menu mobile, fenêtre de souscription (Tab, Échap), FAQ
- [ ] Mobile (375 px) : toutes les pages
- [ ] Lighthouse : accessibilité ≥ 95, SEO ≥ 95
- [ ] `AFFICHER_TEMOIGNAGES_EXEMPLES=false` → aucun exemple visible

### Avant la mise en ligne (bloquant)

- [ ] Toutes les cases de `docs/CONTENU_A_VALIDER.md` (mentions légales, médiateur, TVA…)
- [ ] Validation des pages légales par un juriste
- [ ] Choix de l'hébergeur UE (**décision à prendre avec Junior**)
- [ ] Compte Stripe réel activé, clés live, webhook de production configuré (**à faire par Junior / la cliente**)
- [ ] SMTP de production, `DJANGO_DEBUG=false`, `AFFICHER_TEMOIGNAGES_EXEMPLES=false`, nouvelle `DJANGO_SECRET_KEY`
- [ ] Sauvegardes automatiques de PostgreSQL

## Étape 2 : espace connecté `/espace` (backlog détaillé)

Principe : réutiliser le monolithe Django (nouvelles apps) et le même projet Next.js (routes sous `app/espace/`, protégées par un middleware). Aucune refonte de l'Étape 1.

### Lot A : socle (prérequis)
- [ ] **Celery + Redis** : envoi des e-mails en tâche de fond, tâches planifiées (relances, rappels). Déplacer `envoyer_emails_commande_payee` dans une tâche.
- [ ] Cache Redis partagé pour la limitation de débit (remplace le cache mémoire).
- [ ] App `comptes` : modèle `Utilisateur` (connexion par e-mail), rôles `beneficiaire` et `conseillere` (groupes ou champ `role`).
- [ ] Authentification API : sessions Django + CSRF, ou jetons JWT en cookie `HttpOnly` (décision à consigner dans DECISIONS.md).
- [ ] Next.js : `middleware.ts` qui protège `/espace/*`, page de connexion, mot de passe oublié.

### Lot B : du paiement au dossier
- [ ] App `dossiers` : modèle `Dossier` (bénéficiaire, conseillère, offre, statut, date d'ouverture).
- [ ] Au webhook `checkout.session.completed` : création (ou rattachement) du `Dossier` à partir de `Commande.email_client`, puis e-mail avec **lien d'activation de compte** (jeton à usage unique, durée limitée).
- [ ] Commande de reprise : créer les dossiers des commandes `payee` antérieures à l'Étape 2.
- [ ] `Objectif`, `Etape`, `CompteRendu` (séance) rattachés au dossier ; vue chronologique côté bénéficiaire.

### Lot C : suivi des candidatures
- [ ] Modèle `Candidature` (entreprise/établissement, poste, lien, date, statut, notes).
- [ ] Kanban (à envoyer → envoyée → relance → entretien → réponse), glisser-déposer accessible au clavier.
- [ ] Vue conseillère : candidatures de tous ses bénéficiaires.

### Lot D : documents
- [ ] Dépôt de documents (CV, lettres, relevés) : stockage objet UE (S3 compatible), URL signées, taille et types limités, antivirus si possible.
- [ ] Versions successives d'un CV, commentaires de la conseillère.

### Lot E : messagerie et notifications
- [ ] Messagerie bénéficiaire ↔ conseillère par dossier (fils de discussion, pièces jointes via le lot D).
- [ ] Notifications e-mail (nouveau message, séance à venir) ; préférences de notification.
- [ ] Notifications SMS (prestataire UE, consentement explicite, opt-out).

### Lot F : rendez-vous
- [ ] Créneaux de disponibilité de la conseillère, réservation, modification, annulation selon les règles des CGV.
- [ ] Rappels automatiques (Celery beat), export iCal.
- [ ] Le diagnostic gratuit peut alors quitter l'agenda externe.

### Lot G : facturation et témoignages
- [ ] Espace « Mes factures » (liens vers les factures Stripe), gestion des remboursements via webhook `charge.refunded` → statut `remboursee`.
- [ ] Recueil des témoignages avec consentement dans l'espace bénéficiaire → alimente « Ils ont été accompagnés » (`est_exemple=False`, `consentement_publication_le` renseigné automatiquement).

### Lot H : tableau de bord et partenaires
- [ ] Tableau de bord conseillère (dossiers actifs, séances, candidatures).
- [ ] Espace partenaire (établissements) : demandes de devis suivies, ateliers planifiés.
- [ ] Version anglaise du site (étudiants internationaux) : dupliquer `frontend/content/*` par langue, routes `/en`.

### Exigences transverses Étape 2
- RGPD : registre des traitements, durées de conservation appliquées automatiquement, export et suppression des données d'un bénéficiaire.
- Journal d'audit des actions de la conseillère sur les dossiers.
- Tests : permissions par rôle (un bénéficiaire ne voit jamais le dossier d'un autre).
