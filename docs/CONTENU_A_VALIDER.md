# Contenu à valider avec la cliente

Tout ce qui suit est **provisoire**. Rien ne doit être mis en ligne sans validation de Gracia Ballossath (et d'un juriste pour la partie légale).

## 1. Informations légales manquantes (bloquant pour la mise en ligne)

À renseigner dans `frontend/content/legal.ts` (elles apparaissent surlignées en jaune sur le site tant qu'elles contiennent « À COMPLÉTER ») :

- [ ] Dénomination avec la mention « EI » (obligatoire pour un entrepreneur individuel)
- [ ] SIRET
- [ ] Immatriculation (RNE)
- [ ] Adresse
- [ ] E-mail de contact public
- [ ] Téléphone (facultatif selon le juriste)
- [ ] Hébergeur du site et hébergeur des données (nom, adresse, téléphone ; UE)
- [ ] Médiateur de la consommation (obligatoire avant toute vente à des particuliers)
- [ ] Durées de conservation (contacts, commandes)
- [ ] Conditions d'annulation et de modification des rendez-vous
- [ ] Modalités d'exécution (visio / présentiel, durée des séances, délai de réalisation)
- [ ] Formulaire type de rétractation
- [ ] Clause de responsabilité
- [ ] Prestataire d'envoi d'e-mails et outil d'agenda (sous-traitants RGPD)
- [ ] Date de mise à jour des pages légales

**Les trois pages légales (mentions légales, CGV, confidentialité) sont des squelettes à faire valider par un juriste.**

## 2. Fiscalité

- [ ] **Franchise en base de TVA** : `FRANCHISE_TVA=true` par défaut (mention « TVA non applicable, art. 293 B du CGI » sur les prix, les CGV, la facture Stripe et l'e-mail de confirmation). **À confirmer avec la cliente ou son comptable.** Si la TVA s'applique : passer `FRANCHISE_TVA` et `NEXT_PUBLIC_FRANCHISE_TVA` à `false` et compléter le régime dans les CGV.

## 3. Liens et comptes

- [ ] URL de l'agenda du diagnostic gratuit → `NEXT_PUBLIC_BOOKING_URL` (sinon le bouton mène au formulaire de contact)
- [ ] Réseaux sociaux → `frontend/content/site.ts`, constante `RESEAUX_SOCIAUX` (aucun lien n'est affiché tant que l'URL est vide)
- [ ] Adresse qui reçoit les notifications → `FOUNDER_EMAIL`
- [ ] Adresse d'expédition des e-mails → `DEFAULT_FROM_EMAIL` + paramètres SMTP

## 4. Offres et tarifs (admin Django → Offres)

Chargés par `seed_demo` depuis le business plan, avec la mention « Tarifs indicatifs de lancement ». À relire :

- [ ] Les **descriptions courtes** des offres (rédigées par nous, absentes du business plan)
- [ ] Le rattachement des prestations aux pôles (CV, lettre, LinkedIn, simulation d'entretien classés « transversal »)
- [ ] Les prestations individuelles n'ont pas de liste « inclus » : à compléter si souhaité
- [ ] Le diagnostic est indiqué « 30 minutes, gratuit, sans engagement »

## 5. Textes du site (`frontend/content/site.ts`, `frontend/content/poles.ts`)

- [ ] Accroche « Révéler le potentiel de chaque jeune » (tirée du texte de la fondatrice) et sous-titre
- [ ] Descriptions des quatre piliers (Écouter, Orienter, Préparer, Connecter)
- [ ] Descriptions des trois pôles (« pour qui », « ce que nous travaillons »)
- [ ] Phrase d'engagement : obligation de moyens, la décision appartient à l'entreprise ou à l'établissement
- [ ] Texte du bandeau « Diagnostic gratuit »
- [ ] E-mail de confirmation de commande (`backend/paiements/services.py`) : il annonce que Gracia contactera le client « prochainement » (pas de délai chiffré)

## 6. FAQ (admin Django → FAQ) : réponses provisoires

Aucun chiffre, délai, résultat ni statistique n'a été inventé.

1. **À qui s'adresse l'accompagnement ?** Étudiants (BTS, BUT, licence, master, écoles) pour stage/alternance/apprentissage ; jeunes diplômés pour un premier emploi ; jeunes en reprise d'études, formation ou réorientation.
2. **Comment se déroule le diagnostic gratuit ?** Échange gratuit de 30 minutes pour faire le point et orienter vers l'accompagnement adapté ; réservation depuis le site ; sans engagement.
3. **Quelle différence entre les packs et les prestations ?** Prestation = besoin précis ; pack = plusieurs prestations autour d'un objectif, avec éventuellement des séances de suivi ; le diagnostic aide à choisir.
4. **L'accompagnement garantit-il un stage, une alternance ou un emploi ?** Non : obligation de moyens ; la décision appartient à l'entreprise ou à l'établissement ; liste de ce qui est fourni.
5. **Comment se déroule le paiement ?** En ligne via Stripe depuis la page Tarifs ; aucune donnée bancaire sur nos serveurs ; confirmation par e-mail et facture ; établissements sur devis.
6. **Comment contacter le cabinet ?** Formulaire de contact ou réservation du diagnostic.

## 7. Témoignages : règle impérative

- Trois témoignages **d'exemple** (Camille, Yanis, Inès) ont été créés avec `est_exemple=True`. Ils sont **fictifs**.
- Sur le site, chacun porte le badge **« Exemple illustratif »** et un avertissement est affiché en tête de page.
- En production, `AFFICHER_TEMOIGNAGES_EXEMPLES=false` (valeur par défaut si la variable est absente) : l'API ne renvoie alors **que les témoignages réels**.
- **Présenter des avis fictifs comme authentiques est une pratique commerciale trompeuse, interdite en France** (Code de la consommation). Ne jamais décocher `est_exemple` sur un témoignage inventé.
- Pour publier un vrai témoignage : le créer avec `est_exemple` décoché et renseigner `consentement_publication_le` (l'admin refuse la publication sans cette date). Idéalement, conserver la trace écrite du consentement.
- Piste : recueillir les premiers témoignages réels pendant le **pilote gratuit avec cinq étudiants**, avec leur accord écrit.

## 8. Images provisoires (`frontend/public/images/`)

Illustrations SVG simples, sans photo de personne. Pour les remplacer, garder le **même ratio**, et mettre à jour le chemin dans `frontend/content/images.ts` si l'extension change.

| Fichier | Usage | Ratio |
|---|---|---|
| `hero.svg` | Bandeau de la page d'accueil | 16:9 |
| `fondatrice.svg` | Portrait de la fondatrice (ou envoyer la photo dans l'admin, champ « photo », prioritaire) | 4:5 |
| `pole-stage-alternance.svg` | Carte du pôle 1 | 3:2 |
| `pole-premier-emploi.svg` | Carte du pôle 2 | 3:2 |
| `pole-reprise-etudes.svg` | Carte du pôle 3 | 3:2 |
| `og-image.png` | Aperçu de partage réseaux sociaux | 1200×630 |
| `favicon.svg` | Icône du site | carré |

**Droits** : n'utiliser que des images dont vous détenez les droits : photos de la fondatrice (avec son accord), ou banques d'images libres (Unsplash, Pexels…) en **vérifiant la licence** de chaque image. Ne pas utiliser de photo de personne identifiable sans autorisation.

## 9. Identité visuelle

- [ ] Logo définitif (le logotype texte `components/Logo.tsx` est provisoire)
- [ ] Palette (provisoire, dans `frontend/app/globals.css`, bloc `@theme`)
- [ ] Polices (Bricolage Grotesque pour les titres, DM Sans pour le texte)
