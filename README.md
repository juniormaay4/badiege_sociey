# Badiege Society : site vitrine et souscription en ligne

Site du cabinet **Badiege Society** (accompagnement des jeunes vers le stage, l'alternance, le premier emploi et la reprise d'études). Étape 1 : site public, contenus modifiables dans l'admin Django, souscription et paiement Stripe sans compte.

- **Front** : Next.js 16 (App Router, TypeScript, Tailwind CSS v4), `frontend/`
- **Back** : Django 5.2 + Django REST Framework + PostgreSQL 16, `backend/`
- **Paiement** : Stripe Checkout, confirmé par webhook signé

La mémoire du projet est dans [`CLAUDE.md`](CLAUDE.md) ; les choix techniques dans [`docs/DECISIONS.md`](docs/DECISIONS.md) ; l'avancement et l'Étape 2 dans [`docs/ROADMAP.md`](docs/ROADMAP.md) ; ce que la cliente doit valider dans [`docs/CONTENU_A_VALIDER.md`](docs/CONTENU_A_VALIDER.md).

## Installation en 5 commandes

Prérequis : Docker (avec Compose) et `make`.

```bash
make env          # 1. crée .env à partir de .env.example (le relire)
make build        # 2. construit les images
make up           # 3. démarre db, backend (8000) et frontend (3000)
make migrate seed # 4. crée les tables et charge les offres, la fondatrice, la FAQ…
make superuser    # 5. crée votre compte d'administration
```

- Site : http://localhost:3000
- Admin : http://localhost:8000/admin/
- API : http://localhost:8000/api/offres/

Tests : `make test` (pytest côté Django, contrôle des types et lint côté Next.js).

> Le `package-lock.json` du front n'est pas encore dans le dépôt. Générez-le une fois avec `docker compose run --rm frontend npm install --package-lock-only` (il s'écrit dans `frontend/`), puis commitez-le.

## Stripe en local

1. Créez un compte Stripe et restez en **mode test**. Copiez la clé secrète `sk_test_…` dans `STRIPE_SECRET_KEY`.
2. Installez la [Stripe CLI](https://docs.stripe.com/stripe-cli), puis `stripe login`.
3. Relayez les webhooks vers le backend :
   ```bash
   stripe listen --forward-to localhost:8000/api/paiements/webhook/
   # ou : make stripe
   ```
4. Copiez le secret affiché (`whsec_…`) dans `STRIPE_WEBHOOK_SECRET`, puis `docker compose restart backend`.
5. Sur `/tarifs`, cliquez sur « Souscrire », puis payez avec la carte de test `4242 4242 4242 4242` (date future, CVC quelconque).
6. La commande passe à « Payée » dans l'admin ; les e-mails s'affichent dans `make logs` (backend console en dev).

**N'utilisez jamais de clé live en développement.**

## Fonctionnement du paiement

1. `/tarifs` → fenêtre « Souscrire » (nom, e-mail, acceptation des CGV, demande d'exécution immédiate).
2. `POST /api/paiements/checkout/` : Django relit le prix **en base**, crée la `Commande` (`en_attente`) puis la session Stripe (`price_data`, `invoice_creation`), et renvoie l'URL de paiement.
3. Le client paie sur la page hébergée par Stripe.
4. `POST /api/paiements/webhook/` (signature vérifiée, idempotent) : commande `payee`, e-mail au client et à la fondatrice.
5. `/merci?session_id=…` lit le statut, et réessaie quelques secondes si le webhook n'est pas encore arrivé. Elle ne modifie jamais la commande.

Offres gratuites (diagnostic) et partenaires (sur devis) ne passent pas par Stripe : agenda externe (`NEXT_PUBLIC_BOOKING_URL`) ou formulaire de contact avec sujet pré-rempli.

## Ce que la cliente modifie dans l'admin

Offres et tarifs, fiche de la fondatrice (texte en Markdown et photo), témoignages, FAQ. Les messages de contact et les commandes y sont consultables (commandes en lecture seule, sauf le statut).

Pour recharger les valeurs de départ en écrasant les modifications : `docker compose exec backend python manage.py seed_demo --reinitialiser`.

## Structure

```
backend/   config/ (settings, urls) · contenus/ · contacts/ · paiements/ (services.py = logique Stripe)
frontend/  app/ (pages) · components/ · lib/api.ts (seul accès à l'API) · content/ (textes) · public/images/
docs/      ROADMAP.md · DECISIONS.md · CONTENU_A_VALIDER.md
```

## Déploiement envisagé (à décider)

Le choix de l'hébergeur reste à faire (**hébergement dans l'UE**). Une piste simple :

- **Backend + PostgreSQL** : un hébergeur PaaS ou VPS situé dans l'UE (ex. Scaleway, OVHcloud, Clever Cloud). Image `backend/Dockerfile` (gunicorn), `python manage.py migrate` et `collectstatic` au déploiement, base PostgreSQL managée avec sauvegardes.
- **Front** : image Next.js en mode `standalone` (`next build`), sur le même hébergeur, ou une plateforme Next.js en région UE.
- **Variables de production** : `DJANGO_DEBUG=false`, nouvelle `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` et `CSRF_TRUSTED_ORIGINS` limités aux domaines réels, `SITE_URL`, SMTP, clés Stripe **live**, `AFFICHER_TEMOIGNAGES_EXEMPLES=false`.
- **Stripe** : déclarer l'endpoint `https://<api>/api/paiements/webhook/` dans le tableau de bord (événements `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`) et reporter son secret.
- **Fichiers envoyés** (photo de la fondatrice) : volume persistant ou stockage objet UE.

Voir la liste « Avant la mise en ligne » dans `docs/ROADMAP.md`.
