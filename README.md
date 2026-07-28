# Volrix

Site d’aide à l’achat de BMW d’occasion (Séries 1 à 4, marché européen).

Marque produit : **Volrix** (nom inventé, hors du domaine auto existant).

## Monétisation

Chaque fiche véhicule se débloque à **5,99 €** (paiement unique par configuration).

- Parcours : sélection → aperçu verrouillé → `/debloquer` → paiement → fiche complète
- Stripe : renseigner `STRIPE_SECRET_KEY` dans `.env`
- Sans Stripe : mode démo local pour valider le parcours

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 4
- Données V1 : `data/bmw-check.json`
- Schéma Prisma normalisé prêt pour PostgreSQL : `prisma/schema.prisma`

## Installation

```bash
cd bmw-check
npm install
cp .env.example .env
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build production |
| `npm run start` | Serveur production |
| `npm test` | Tests unitaires (score & prix) |
| `npm run lint` | ESLint |

## Arborescence des pages

- `/` accueil
- `/trouver-une-bmw` sélecteur
- `/bmw/[generation]/[model]` fiche modèle
- `/moteurs/[engine]` fiche moteur
- `/problemes/[slug]` fiche problème
- `/checklist/[vehicle]` checklist interactive
- `/score-achat` score + prix max
- `/comparer` comparateur
- `/cout-entretien` calculateur
- `/garage` sauvegarde locale
- `/methodologie` sources & limites
- `/admin` back-office (mot de passe)

## Administration

Mot de passe par défaut : `bmw-check-admin`  
À surcharger via `ADMIN_PASSWORD` dans `.env`.

Export JSON : `/api/admin/export` (depuis l’admin connecté).

Pour publier une nouvelle base : remplacer `data/bmw-check.json` puis redémarrer. Conservez `data/BMW_Check_Base_Donnees.xlsx` comme back-office éditorial humain.

## Déploiement (Vercel)

1. Importer le dossier `bmw-check` dans Vercel.
2. Définir `ADMIN_PASSWORD` et `NEXT_PUBLIC_SITE_URL`.
3. Déployer. Aucune base externe n’est requise en V1 (JSON embarqué).

### Passage PostgreSQL (étape suivante)

1. Remplacer le provider SQLite par `postgresql` dans `prisma/schema.prisma`.
2. Définir `DATABASE_URL`.
3. Écrire un seed depuis `data/bmw-check.json`.
4. Brancher `src/lib/data.ts` sur Prisma.

## Avertissement éditorial

Estimations éditoriales. Le diagnostic réel dépend du véhicule, de son historique, de son usage et du tarif du réparateur.
