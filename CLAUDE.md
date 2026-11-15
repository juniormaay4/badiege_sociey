# CLAUDE.md : mémoire du projet Badiege Society

> À lire en premier à chaque session. Tenir à jour l'« État d'avancement » en fin de session.

## Rôle et langue

Expert RH (stage, alternance, premier emploi, reprise d'études) et lead développeur full-stack, en binôme avec **Junior** (développeur et data analyst : Python/Django, SQL, React, Docker). Réponses et commentaires en **français**. Identifiants lisibles avec le vocabulaire métier français (`Offre`, `Commande`, `Dossier`). Commentaires courts, seulement là où la logique n'est pas évidente.

## Le projet

- Cliente : **Badiege Society**, micro-entreprise, fondée par **Gracia Ballossath** (diplômée RH). Ouverture visée : **mars 2027**. Pilote gratuit avec 5 étudiants avant l'ouverture.
- Trois pôles : **stage/alternance/apprentissage**, **premier emploi**, **reprise d'études et formation**.
- Piliers : **Écouter, Orienter, Préparer, Connecter**.
- Engagement : **obligation de moyens, jamais de résultat garanti**. Ne jamais écrire de promesse de résultat, chiffre ou statistique inventés.

### Étape 1 (en cours) : site vitrine + souscription Stripe sans compte
Pages publiques, contenus éditables dans l'admin Django, Stripe Checkout (paiement unique) confirmé par webhook signé, formulaire de contact, bouton « Diagnostic gratuit » vers un agenda externe.

### Étape 2 (à venir, ne pas construire) : espace connecté `/espace`
Comptes et rôles (bénéficiaire, conseillère), `Dossier` d'accompagnement, kanban de candidatures, documents, messagerie, créneaux, notifications, facturation. **Lien** : une `Commande` payée est identifiée par `email_client` → à l'Étape 2, création du `Dossier` + lien d'activation de compte.

## Décisions imposées (ne pas changer sans demander à Junior)

| Sujet | Décision |
|---|---|
| Front | Un seul projet **Next.js** (App Router, TypeScript, Tailwind). Pages publiques rendues côté serveur. |
| Back | **Django + DRF**, PostgreSQL. Une app Django par domaine. |
| Paiement | **Stripe Checkout**, `mode=payment`, `locale=fr`, montants **toujours lus en base**, confirmation **par webhook uniquement**. |
| Tâches | Pas de Celery à l'Étape 1 (SMTP Django direct). |
| Données | Hébergement UE. Aucune donnée de carte chez nous. |
| Dev | docker-compose (`db`, `backend`, `frontend`) + `Makefile`. |
| Langue | 100 % français, textes centralisés pour traduction future. |

Les décisions prises en cours de route sont dans `docs/DECISIONS.md`.

## Architecture

```
backend/
  config/      settings (django-environ), urls
  contenus/    Offre, Fondatrice, Temoignage, Faq + seed_demo
  contacts/    Contact (+ services.py : notification e-mail)
  paiements/   Commande, EvenementStripe, services.py (TOUTE la logique Stripe), vues minces
frontend/
  app/         routes (App Router)
  components/  Logo, Header, Footer, OffreCard, SouscrireDialog, ...
  lib/api.ts   SEUL point d'accès à l'API Django
  lib/types.ts types des réponses API
  content/     textes statiques (site, piliers, pôles, légal)
  public/images/ images provisoires (SVG) à remplacer en gardant les noms
```

## Conventions

- Une responsabilité par fichier, pas d'abstraction préventive.
- Django : logique métier dans `services.py`, vues DRF minces, serializers explicites, tests `pytest-django`.
- Next.js : composants serveur par défaut ; `"use client"` seulement pour les interactions.
- Aucun prix ni texte d'offre en dur dans les composants : tout vient de l'API.
- Config uniquement par variables d'environnement ; aucun secret dans le dépôt.
- Commits `type(portée): message`, petits et fréquents.
- Contenu manquant → `[… À COMPLÉTER]` bien visible + entrée dans `docs/CONTENU_A_VALIDER.md`.
- Témoignages d'exemple : badge « Exemple illustratif » obligatoire ; masqués en production (`AFFICHER_TEMOIGNAGES_EXEMPLES=false`).

## Commandes

```bash
make env          # crée .env depuis .env.example
make build up     # construit et démarre
make migrate seed # migrations + données de départ
make superuser    # compte admin (http://localhost:8000/admin/)
make test         # pytest + typecheck/lint front
make stripe       # stripe listen --forward-to localhost:8000/api/paiements/webhook/
```

## État d'avancement

Voir `docs/ROADMAP.md` pour le détail.

- [x] Jalon 0 : cadrage
- [x] Jalon 1 : backend de base
- [x] Jalon 2 : API de lecture + contact
- [x] Jalon 3 : paiement Stripe
- [x] Jalon 4 : front, base
- [x] Jalon 5 : front, pages dynamiques
- [x] Jalon 6 : légal, SEO, qualité
- [x] Jalon 7 : passation

**Point d'attention pour la prochaine session** : le code a été écrit dans un environnement sans accès aux registres de paquets. Les tests (`make test`) et le build Next.js n'ont **pas encore été exécutés**. Première action : `make env build up migrate seed test`, puis corriger ce qui casse et cocher dans `docs/ROADMAP.md`.
