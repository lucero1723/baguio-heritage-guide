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
- `/visit` — transport, seasonal guidance, tourism office hours, and an email inquiry form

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

## Resend contact form

The inquiry form sends messages through Resend. Configure these server-only
environment variables before testing or deploying:

```text
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=the-inbox-that-should-receive-inquiries@example.com
RESEND_FROM_EMAIL=no-reply@your-verified-domain.example
```

For local development, copy `.env.example` to `.env` and replace the
placeholders. Never commit `.env` or paste a real API key into source control.
In Vercel, add all three values under **Project Settings → Environment
Variables** for the environments you deploy, then redeploy. The sender address
must use a domain verified with Resend. The API validates all submitted fields
and includes a hidden honeypot; successful requests redirect to `/thanks`, and
validation or delivery failures redirect to `/error`. The form sends the
message to `CONTACT_TO_EMAIL` and uses the visitor's address only as `Reply-To`.

The project is configured for static pages plus the on-demand `/api/contact`
endpoint using the Vercel adapter. Keep this bonus work on its feature branch
until delivery has been verified with your own Resend account and Vercel
environment variables.

## Notes

- Visitor messages are emailed to the configured site contact; do not submit
  sensitive personal information. For official visitor updates, use the
  [Baguio VISITA portal](https://visita.baguio.gov.ph/).
- Landmark and festival photo captions link to each Wikimedia Commons source
  and its license. The map is provided by OpenStreetMap; map data attribution
  appears below the embedded map.
- Office hours and festival periods can change. Confirm details with official
  city and provincial sources before travel.
# baguio-city-benguet-summer-capital-cordilleran-craft-guide
# baguio-city-benguet-summer-capital-cordilleran-craft-guide
# baguio-city-benguet-summer-capital-cordilleran-craft-guide
# baguio-city-benguet-summer-capital-cordilleran-craft-guide
