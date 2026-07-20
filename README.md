# Bombay Palace — Site vitrine

Site web du **Bombay Palace**, restaurant indien & buffet à volonté — 1 rue Bellièvre, 69005 Lyon.
Projet client réalisé par **LSDEV**.

- **Frontend** : `frontend/` — Next.js 14 + TypeScript + Tailwind + anime.js + Framer Motion.
- **Backend** : à brancher (Express + Resend pour réservation/contact) — voir `frontend/README.md`.

## Objectifs

Augmenter les réservations et la notoriété du restaurant : SEO (metadata + Schema.org Restaurant),
photos réelles, avis Google, buffet mis en avant, Google Maps intégré, expérience animée soignée.

## Démarrage rapide

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

## Mise sur GitHub

Le dépôt git est initialisé à la racine du projet (`Bombay Palace Lyon/`).

```bash
# créer le repo distant (compte perso) puis :
git remote add origin git@github.com:<compte>/bombay-palace-lyon.git
git push -u origin main
```

> Le push n'a **pas** été effectué automatiquement : il nécessite tes identifiants GitHub
> et le nom du dépôt. Dis-moi le compte/URL et je pousse.

## À valider avant mise en production

1. Droits sur les photos issues d'agrégateurs (`frontend/public/images/guru-*.jpg`) —
   idéalement remplacées par des photos HD fournies par le restaurant.
2. Coordonnées GPS exactes (`frontend/content/address.json`).
3. Branchement backend du formulaire de réservation.
4. Domaine + variables d'env Vercel.
