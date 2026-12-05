# ShebaByte

Company website for **ShebaByte** — a technology company building software and digital solutions for businesses.

📍 Gelan, Sidama, Awash, Ethiopia · 📞 +251 940 263 748 · ✉️ shebabyte@gmail.com

**Stack:** Next.js (App Router) · React 19 · TypeScript · Tailwind CSS v4

## Develop
```bash
npm install
cp .env.local.example .env.local   # then fill in the values (see below)
npm run dev                        # http://localhost:3000
npm run lint                       # type-check
npm run build && npm start         # production build
```

## Configuration (`.env.local` / hosting environment variables)
| Variable | Purpose |
|---|---|
| `GMAIL_USER` | Gmail address that sends contact-form emails |
| `GMAIL_APP_PASSWORD` | 16-character Google **App Password** (Google Account → Security → 2-Step Verification → App passwords). Never commit it. |
| `CONTACT_TO` | Where messages are delivered (defaults to shebabyte@gmail.com) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for SEO/sitemap, e.g. `https://shebabyte.com` (on Vercel it falls back to the production domain automatically) |

Without Gmail credentials the form works in development (messages are logged) but shows an error in production so messages are never silently lost.

## Content
All copy lives in `lib/data.ts` (services, process, FAQ, contact details). Set `contact.linkedin` to show LinkedIn links.

### Services and SEO
Each entry in `services` (`lib/data.ts`) becomes a page at `/services/<slug>` aimed at one search phrase, and is added to the home page, footer and sitemap automatically. Delete an entry to drop that service. The search title, description and keywords for the home page are in `site`; structured data is built in `lib/seo.tsx`.

Set `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` to the codes from Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml` in each.

### Guides
Articles in `lib/guides.ts` become pages at `/guides/<slug>`, each answering one question people search for. Add an entry to publish a new guide; it appears in the guides index and sitemap automatically. Keep them factual: no invented prices or client names.

### Products
Product pages live under `app/products/<slug>/` and read their copy from `lib/data.ts` (`pharmatrack`, listed in `products`). PharmaTrack's screenshots are in `public/products/pharmatrack/` and come from the PharmaTrack repo's `public/screens/*-light.png`; copy them again after the product's UI changes.

## Deploy (Vercel)
1. Push to GitHub and import the repo in Vercel.
2. Add the environment variables above in Project → Settings → Environment Variables.
3. Deploy, then submit the contact form once to confirm email delivery.

## Credits
Crown icon from [game-icons.net](https://game-icons.net) (CC BY 3.0) — keep the footer credit.
