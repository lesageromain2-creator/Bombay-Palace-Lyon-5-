# DESIGN BRIEF — Bombay Palace (Lyon 5)

**Secteur :** Restaurant indien / buffet à volonté
**Positionnement :** « Palace des épices » — chaleureux, généreux, authentique, un cran au-dessus du resto indien de quartier.

## Direction artistique

| Token | Valeur | Usage |
|-------|--------|-------|
| primary | `#7A1B25` | Maroon royal — barres, CTA secondaires, titres |
| secondary | `#E2952A` | Safran / curcuma — accents, hover |
| accent | `#D4A93A` | Or marigold — CTA principaux, filets dorés |
| peacock | `#0F5B5B` | Bleu paon — touches ponctuelles (textile indien) |
| ivory | `#FBF3E7` | Ivoire chaud — fond principal |
| dark | `#24140E` | Brun très foncé — hero, footer, texte |

**Typographies :** `Marcellus` (titres, allure « palais ») + `Mukta` (corps, dessinée pour les écritures indiennes).

**Motifs signature :** arches indiennes (médaillon photo « à propos », haut de cartes), filets dorés animés (`gold-rule` + shimmer), grille tramée discrète (`spice-noise`).

## Animations (anime.js v4 + Framer Motion)

- **Hero** : révélation orchestrée (timeline anime.js, stagger) + Ken Burns lent sur l'image + filet doré qui se déploie + indicateur de scroll pulsé.
- **Compteurs** : count-up anime.js déclenché à l'entrée dans le viewport (note, avis, prix, fait-maison).
- **Carrousel galerie** : crossfade + léger zoom pilotés par anime.js, autoplay + miniatures + flèches.
- **Scroll reveals / lightbox / avis** : Framer Motion.

## Écarts vs interdits design (respectés)

- Palette 100 % propre, aucune réutilisation d'un autre site.
- Pas de gradient violet→bleu, pas de fond blanc + gris générique.
- Structure hero inédite (image plein écran alignée en bas, contenu ancré bas-gauche).
- Aucun texte inventé : contenus issus des données réelles scrapées.

## Pages

Accueil · Le buffet & la carte · Galerie · Réservation · Contact/Accès (Google Maps).
