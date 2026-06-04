# Hotel Shree Hari Anant — Badrinath

Next.js website for **Hotel Shree Hari Anant** with JSON-based booking storage (no Firebase).

## Setup

```bash
cd hotel-shree-hari-anant
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Bookings

- Data file: `data/bookings.json`
- API: `GET/POST /api/bookings`, `DELETE /api/bookings/[id]`
- Admin panel: `/admin` (credentials in `src/lib/site.ts`)

**Note:** File writes work when the app runs on a server with a writable filesystem. On read-only hosts (e.g. some serverless deploys), use a VPS, Node server, or switch storage later.

## Update room photos

Edit image URLs in `src/lib/images.ts` — same postimg links are pre-filled for you to replace.

## Hotel details

| Field | Value |
|-------|--------|
| Phone | +91 75790 00878 |
| Maps | [Google Maps](https://maps.app.goo.gl/xjqG271XbdQKoUsw9?g_st=iw) |

## SEO

Set your live domain before deploying:

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://www.your-domain.com
```

This powers canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph tags, Twitter cards, and JSON-LD (Hotel, WebSite, LodgingBusiness, FAQ).

Edit page titles and descriptions in `src/lib/seo.ts`.

## Build

```bash
npm run build
npm start
```
