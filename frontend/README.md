# Bombay Palace — Site vitrine (frontend)

Site vitrine du **Bombay Palace**, restaurant indien & buffet à volonté, 1 rue Bellièvre, 69005 Lyon.

Réalisé par **LSDEV** sur le stack maison.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (DA sur-mesure — voir `tailwind.config.ts`)
- **anime.js v4** — hero, compteurs, carrousel galerie
- **Framer Motion** — révélations au scroll, lightbox, avis
- **lucide-react** — icônes
- Images optimisées via `next/image`
- Données structurées **Schema.org / Restaurant** (SEO — étoiles, horaires, prix dans Google)

## Démarrer

```bash
npm install
cp .env.example .env.local   # renseigner NEXT_PUBLIC_SITE_URL, etc.
npm run dev                  # http://localhost:3000
```

## Build & prod

```bash
npm run build
npm start
```

## Structure

```
app/            Pages App Router (accueil, menu, galerie, réservation, contact) + sitemap/robots
components/     Navbar, Footer, HeroAnime, GalleryCarousel, ReviewsCarousel, StatsCounter, MapSection…
content/        Sources de vérité (JSON) : brand, address, menu, reviews, home, images-map
public/images/  Photos du restaurant (voir provenance ci-dessous)
```

Tout le contenu (textes, prix, avis, coordonnées) vit dans `content/*.json` — **aucune donnée en dur dans les composants**.

## Données & photos — provenance

- **Coordonnées, horaires, prix du buffet, note** : site officiel `bombay-palace-lyon.com`, fiche Uniiti, Google, RestaurantGuru (données publiques, restaurant réel).
- **Avis** : avis Google authentiques (verbatim).
- **Photos** (`public/images/`) :
  - `gallery-official-*.png` — galerie officielle du restaurant (fiche Uniiti).
  - `guru-*.jpg` — photos agrégées via RestaurantGuru.

> ⚠️ **À valider avant mise en ligne** : confirmer avec le propriétaire les droits sur les photos issues d'agrégateurs (`guru-*`). Idéalement, les remplacer par des photos HD fournies par le restaurant. Vérifier également les coordonnées GPS (`content/address.json`).

## Réservation

Le formulaire poste sur la **route API interne** `app/api/reservations/route.ts` (serverless,
déployée sur Vercel — pas de backend séparé) :

1. Enregistre la demande dans **Supabase** (table `reservations`, voir `../supabase/schema.sql`).
2. Envoie un email de notification au restaurant via **Resend**.

Si les variables d'env ne sont pas définies (ex. local), la route confirme quand même la demande
côté UX. Variables requises en prod : voir `.env.example` (Supabase + Resend).

## Déploiement

- **Vercel** (frontend) : importer le repo, définir `NEXT_PUBLIC_SITE_URL`.
- Domaine : `bombay-palace-lyon.com`.
