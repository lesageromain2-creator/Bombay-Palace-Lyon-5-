# Tester le site en local

## Prérequis
- Node.js 18.17+ (recommandé : Node 20 LTS) et npm.

## Lancer le site (mode dev)

```bash
cd frontend
npm install        # déjà fait une fois ; à refaire seulement après un git clone
npm run dev
```

Puis ouvrir **http://localhost:3000**

- Le fichier `frontend/.env.local` est déjà prêt pour le local (aucune clé requise).
- Google Maps s'affiche sans clé (iframe embed).
- Le formulaire de réservation affiche une **confirmation locale** tant que le backend
  n'est pas branché (`NEXT_PUBLIC_API_URL` vide).

## Tester le build de production en local

```bash
cd frontend
npm run build      # doit finir sans erreur (10 pages)
npm start          # sert la version prod sur http://localhost:3000
```

## Pages à vérifier
- `/` accueil (hero animé, compteurs, plats signature, buffet, avis, carte)
- `/menu` buffet + carte
- `/galerie` carrousel + grille filtrable + lightbox
- `/reservation` formulaire
- `/contact` accès + Google Maps

## Après un clone frais (autre machine)

```bash
git clone https://github.com/lesageromain2-creator/Bombay-Palace-Lyon-5-.git
cd "Bombay-Palace-Lyon-5-/frontend"
cp .env.example .env.local
npm install
npm run dev
```
