# Cinecraft Media website

The site for Cinecraft Media, a photo and film studio at Krishnapura, Hanmakonda. Built with Next.js 16
(App Router). Every page is generated as static HTML at build time; the only server code is the enquiry
form's endpoint, `/api/enquiry`.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (23 pages)
npm start            # serve the production build
```

## Before going live: fill in these settings

Copy `.env.example` to `.env.local` (and add the same values in your host's dashboard, for example
Vercel, under Project, Settings, Environment Variables). Anything left empty is hidden on the site,
so nothing broken ever shows.

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The live domain, e.g. `https://cinecraftmedia.in`. Used for canonical links, the sitemap, share cards and search data. |
| `NEXT_PUBLIC_PHONE` | Studio phone, digits with country code, e.g. `919876543210`. Shows the Call links. |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp number, same format. Shows the WhatsApp links. |
| `NEXT_PUBLIC_EMAIL` | Public email address. |
| `NEXT_PUBLIC_INSTAGRAM`, `NEXT_PUBLIC_YOUTUBE`, `NEXT_PUBLIC_FACEBOOK` | Full profile links, shown in the footer and in the search data. |
| `RESEND_API_KEY` | Optional: key from [resend.com](https://resend.com) so you also get each booking by email. |
| `ENQUIRY_TO_EMAIL` | The inbox that receives booking enquiries. |
| `ENQUIRY_FROM_EMAIL` | Optional sender, on a domain verified in Resend (default `Cinecraft Media website <onboarding@resend.dev>`, fine for testing only). |
| `ENQUIRY_WEBHOOK_URL` | Optional: also (or instead) post each enquiry as JSON to a webhook, e.g. a Google Sheet via Apps Script, Zapier or Make. |

**The booking form sends to WhatsApp.** When a visitor fills it in and presses "Book on WhatsApp", WhatsApp
opens (the app on a phone, WhatsApp Web on a computer) to `NEXT_PUBLIC_WHATSAPP` with their name, phone,
shoot, date, venue and note written out; they tap Send and it reaches your WhatsApp. Nothing reaches you if
they do not tap Send, which is how WhatsApp works for every website (sending automatically needs the paid
WhatsApp Business API). As a backup the same form is also posted to `/api/enquiry`: set Resend or a webhook
above and you get every request by email or in a sheet too, even when someone closes WhatsApp. Without
JavaScript the form posts only to `/api/enquiry`.

## Edit the content

- **Business details** (name, address, towns served): `src/lib/site.ts`
- **Services, packages, prices and each service's questions:** `src/lib/services.ts`
- **Home page questions:** `src/lib/faq.ts`
- **Home page packages (Instant reel, Monthly content, Wedding day):** the `packages` list at the top of
  `src/app/page.tsx`. The services list on the home page reads `src/lib/services.ts`.
- **Privacy and terms:** `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`

Every price is a **launch price for the first two months** and a placeholder until you confirm it
(reels from ₹1,499, iPhone shoots from ₹1,299, Instagram management from ₹9,999 a month, weddings from
₹24,999 a day). The site promises "Found a lower quote in Warangal? We will beat it" on the home and pricing
pages: keep it only if you will honour it, and take it down (search for "beat it") when the launch offer ends.

## Logo, colours and your own reels

The site is dark like the logo: black, white and the logo's red (`#e80206`), with Outfit for type.
The colours are the `tokens` block in `src/app/layout.tsx`.

- **Logo:** `brand-src/logo-original.webp` is the original you sent. `node scripts/build-logo.mjs`
  cuts it out of its black ground into `public/brand/` (the header logo at 1x and 2x, the full logo
  with the tagline) and makes the app icons (`public/apple-icon.png`, `icon-192.png`, `icon-512.png`).
  The browser-tab icon `public/icon.svg` is the camera mark redrawn, because the logo's words cannot be
  read at tab size. Send an SVG or AI file of the logo for the sharpest result.
- **Reels:** the site plays no video. The home page shows covers of your own Instagram reels that open
  them on Instagram. The originals are kept in `.ig-src/` (not served). `sh scripts/build-media.sh` (needs
  ffmpeg) makes the covers in `public/media/` (delete the .mp4 files it also writes if you do not use them). To show a new reel, download it into `.ig-src/<id>.mp4` and `.jpg`,
  add it to that script and to `src/lib/reels.ts`.
- **Contacts:** the Call/WhatsApp number (+91 63041 23770) and email come from your Instagram posts;
  change them in `.env` (see `.env.example`) or in `src/lib/site.ts`.

## Photographs

Twelve photographs are stills from your own reels (the `c-` files in `.photo-src/`, cut by
`sh scripts/reel-stills.sh`): weddings, functions, the promo presenter. Only people from your own shoots
appear on the site. The rest are licensed stand-ins from Wikimedia Commons (credited on `/credits`): temples,
products, kit, a drone, Hyderabad apartments and an iPhone. Replace them with your own work:

1. Put your photograph in `.photo-src/` with the **same name** as the one it replaces (for example
   `.photo-src/f76262234.jpg` is the home page hero). Long edge of 1920px or more.
2. Mark it as yours in `.photo-src/credits.json`: `{ "f76262234": { "source": "client" } }`.
3. Run `node scripts/build-photos.mjs`. It makes the WebP sizes in `public/assets/img/` and updates
   `src/lib/photos.generated.json`. Each file name carries a hash of the photograph, so visitors never see
   a cached old copy.
4. Update the photograph's description (`alt`) where it is used, then rebuild.

## Deploy

On Vercel: import the folder (or its Git repository), add the environment variables above, deploy, then
add your domain. Afterwards submit `https://<your-domain>/sitemap.xml` in Google Search Console and set up
a Google Business Profile with the same name, address and phone as the site.

## Search setup already in place

Per-page titles and descriptions, canonical links, Open Graph share cards, `sitemap.xml`, `robots.txt`, a
web manifest and icons, and structured data: LocalBusiness with the service catalogue and areas served,
Service, FAQ and breadcrumbs on each page.

## Design kit

The layout, type and motion come from the files in `public/assets/` (system, motion, layout, moments).
They are loaded as plain files; page-specific styles are in `public/assets/site.css`.

## Not in the repository

The original reel downloads (`.ig-src/`) and original photographs (`.photo-src/`) are large and stay on the
computer that built the site; only their web versions (`public/media/`, `public/assets/img/`) are committed.
Keep a copy of those two folders to rebuild the media or photographs later.
