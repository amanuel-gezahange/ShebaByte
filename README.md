# ShebaByte

Company website for **ShebaByte** — a technology company building software and digital solutions for businesses.

📍 Saris, Adey Ababa, Addis Ababa, Ethiopia · 📞 +251 940 263 748 · ✉️ info@shebabyte.com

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
| `MAIL_USER` | Business mailbox (Neo) that sends contact-form emails, e.g. info@shebabyte.com |
| `MAIL_PASSWORD` | Password of that mailbox. If you change the mailbox password, update it here and in Vercel. Never commit it. |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Optional backup sender: a Gmail address and its 16-character Google App Password. Used only when sending through the mailbox above fails. |
| `CONTACT_TO` | Where messages are delivered (defaults to info@shebabyte.com) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for SEO/sitemap, e.g. `https://shebabyte.com` (on Vercel it falls back to the production domain automatically) |

Without mail credentials the form works in development (messages are logged) but shows an error in production so messages are never silently lost.

## Content
All copy lives in `lib/data.ts` (services, process, FAQ, contact details). Set `contact.linkedin` to show LinkedIn links.

### Services and SEO
Each entry in `services` (`lib/data.ts`) becomes a page at `/services/<slug>` aimed at one search phrase, and is added to the home page, footer and sitemap automatically. Delete an entry to drop that service. The search title, description and keywords for the home page are in `site`; structured data is built in `lib/seo.tsx`.

Set `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` to the codes from Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml` in each.

### Client reviews

**How a client leaves a review**
1. They open the website and tap **Leave a review** in the menu (on phones it is inside the ☰ menu). You can also send them `https://your-domain.com/review`, or they can tap a star on the home page or use the footer link.
2. They pick a star rating, write their review, add their name, business and what was built for them, give a phone or email (not published) and tick the consent box. No account or password is needed.

**How you approve it**
1. Open `/admin/reviews` and sign in with `ADMIN_PASSWORD`.
2. Check it is from a real client, then **Publish**, hide or delete it. Nothing appears on the site until you publish it.

The site also tries to email you when a review arrives (this needs the mail variables).

A message you can send a client on WhatsApp:

> Hello! Thank you for working with ShebaByte. Could you take two minutes to tell us how it went, good or bad? https://your-domain.com/review

**Set up once**
1. Create a project at supabase.com.
2. In **SQL Editor**, paste all of `supabase/reviews.sql` and run it. (A table without the role, service and contact columns runs `supabase/add-fields.sql` instead.)
3. Add `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (Project Settings → API Keys, a **secret** key) and `ADMIN_PASSWORD` (12+ characters) to `.env.local` and to Vercel. Set `NEXT_PUBLIC_SITE_URL` in Vercel too.

Local development and the live site use the same database, so delete your test reviews in `/admin/reviews`.

### Guides
Articles in `lib/guides.ts` become pages at `/guides/<slug>`, each answering one question people search for. Add an entry to publish a new guide; it appears in the guides index and sitemap automatically. Keep them factual: no invented prices or client names.

Set `lang: "am"` on a guide written in Amharic: it is listed under "በአማርኛ" and on `/am`, and shown in an Ethiopic font. If it translates an English guide, set `twin` on both.

### City pages
Each entry in `lib/locations.ts` becomes a page at `/locations/<slug>` for people who search "software company in <city>", and is added to the footer and sitemap. Write text that is true and particular to that city. Do not copy one city's text to another, because search engines treat near-identical city pages as spam.

## Deploy (Vercel)
1. Push to GitHub and import the repo in Vercel.
2. Add the environment variables above in Project → Settings → Environment Variables.
3. Deploy, then submit the contact form once to confirm email delivery.

## Credits
Crown icon from [game-icons.net](https://game-icons.net) (CC BY 3.0) — keep the footer credit.
