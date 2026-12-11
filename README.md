# Baguio City, Benguet

**Summer Capital & Cordilleran Craft Guide**

A responsive cultural heritage, tourism, and festival guide to Baguio City and
the surrounding Cordillera. Built with Astro, Tailwind CSS v4, and GSAP.

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Astro prints the local development URL. Build and preview the static site with:

```sh
npm run build
npm run preview
```

## Pages

- `/` — destination overview and featured highlights
- `/landmarks` — eight heritage places with photos and an OpenStreetMap view
- `/festivals` — annual Baguio and Benguet events, etiquette, and travel tips
- `/visit` — transport, seasonal guidance, tourism office hours, and an accessible inquiry form

## Project structure

```text
src/
├── components/   Header, footer, cards, page banner, sections, and form
├── data/         Site, landmark, and festival content
├── layouts/      Shared page layout and metadata
├── pages/        Four static routes
├── scripts/      GSAP motion, scroll effects, and theme/menu controls
└── styles/       Tailwind v4 theme and semantic design tokens
```

## Notes

- The contact form is a client-side demonstration. It validates fields but
  does not send or store submissions; current visitor contacts are linked to
  the official [Baguio VISITA portal](https://visita.baguio.gov.ph/).
- Landmark and festival photo captions link to each Wikimedia Commons source
  and its license. The map is provided by OpenStreetMap; map data attribution
  appears below the embedded map.
- Office hours and festival periods can change. Confirm details with official
  city and provincial sources before travel.
