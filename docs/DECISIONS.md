# Décisions d'architecture

Format : décision, raison, alternative écartée. Les décisions imposées par le cahier des charges sont dans `CLAUDE.md`.

## D1 : Prix Stripe construits à la volée (`price_data`)
- **Raison** : la base (`Offre.prix_centimes`) est la seule source de vérité ; la cliente modifie un prix dans l'admin sans toucher à Stripe.
- **Écartée** : synchroniser des `Product`/`Price` Stripe (double saisie, risque de désynchronisation).

## D2 : La `Commande` est créée avant la session Stripe
- **Raison** : on dispose d'un `commande_id` à mettre dans `metadata`, et d'une trace même si le client abandonne. Si la création de session échoue, la commande est marquée `annulee`.
- **Écartée** : créer la commande dans le webhook (perte de trace des abandons, pas de nom client si Stripe ne le renvoie pas).

## D3 : Idempotence du webhook par `EvenementStripe` + transaction
- **Raison** : Stripe peut renvoyer un même événement. On insère `stripe_event_id` (unique) dans la même transaction que la mise à jour de la commande ; un doublon est ignoré. Les e-mails partent après `transaction.on_commit` pour ne pas être envoyés si la transaction échoue.
- **Écartée** : se fier uniquement au statut de la commande (ne couvre pas tous les types d'événements à venir, ex. remboursements).

## D4 : `checkout.session.expired` → commande `annulee`
- **Raison** : garder un historique propre des sessions abandonnées (expiration Stripe après 24 h par défaut).

## D5 : Limitation de débit via le throttling DRF (`ScopedRateThrottle`)
- **Raison** : intégré à DRF, sans dépendance. Taux : contact 5/h, checkout 20/h par IP. Cache mémoire local suffisant à l'Étape 1 (un seul processus) ; passer à Redis à l'Étape 2 avec Celery.
- **Écartée** : `django-ratelimit` (dépendance supplémentaire pour le même résultat).

## D6 : Anti-spam par champ piège (`site_web`)
- **Raison** : invisible pour l'humain, pas de service tiers ni de cookie (RGPD). Si rempli, on répond 201 sans rien enregistrer pour ne pas renseigner le robot.
- **Écartée** : reCAPTCHA (cookies tiers, consentement, envoi de données hors UE).

## D7 : Markdown de la fondatrice rendu côté serveur Django en HTML assaini
- **Raison** : le front n'a pas à embarquer de parseur Markdown ; l'API renvoie `texte` (brut) et `texte_html`. Le texte est d'abord échappé (`html.escape`, sans toucher aux guillemets) puis converti par `markdown` : aucun HTML brut saisi dans l'admin ne passe, seul le Markdown est interprété.
- **Écartée** : rendu Markdown côté Next.js (dépendance JS de plus).

## D8 : Une seule instance `Fondatrice` (singleton simple)
- **Raison** : `save()` force `pk=1` ; l'admin interdit l'ajout s'il en existe déjà une. Simple et lisible.
- **Écartée** : `django-solo` (dépendance pour peu de chose).

## D9 : Route de confirmation `/api/paiements/commandes/<session_id>/`
- **Raison** : ne renvoie que `offre_nom` et `statut`. Le `session_id` Stripe est long et non devinable ; aucune donnée personnelle exposée.

## D10 : Textes statiques du front dans `frontend/content/*.ts`
- **Raison** : centralisés et typés ; la traduction anglaise (V2) consistera à dupliquer ces fichiers par langue. Pas de bibliothèque i18n à l'Étape 1.
- **Écartée** : `next-intl` dès maintenant (complexité inutile tant qu'il n'y a qu'une langue).

## D11 : Mention TVA côté front via `NEXT_PUBLIC_FRANCHISE_TVA`
- **Raison** : le front affiche la mention sans appel API supplémentaire. Le backend reste maître pour la facture Stripe (`FRANCHISE_TVA`). Les deux variables doivent avoir la même valeur (rappel dans `.env.example`).
- **Écartée** : endpoint `/api/config/` (appel en plus pour une seule valeur).

## D12 : `ATOMIC_REQUESTS` désactivé, transactions explicites dans `services.py`
- **Raison** : on contrôle précisément ce qui est atomique (webhook) et quand partent les e-mails.
