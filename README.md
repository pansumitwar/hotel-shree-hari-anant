# Hotel Shree Hari Anant — Badrinath

Static **React + Vite** website for **Hotel Shree Hari Anant**. Bookings use **Firebase Firestore** (works on GoDaddy cPanel without Node.js).

## Setup

```bash
npm install
cp .env.example .env.local
# Fill Firebase keys — see FIREBASE-SETUP.md
npm run dev
```

Open http://localhost:5173

## Bookings

- Storage: **Firebase Firestore** collection `bookings`
- Public form: `/booking`
- Admin: `/admin` (Firebase Auth email/password)
- Rules: `firestore.rules`

Static hosting **cannot** read/write `data/bookings.json` on the server. Firebase replaces that.

## Deploy to GoDaddy cPanel

1. [FIREBASE-SETUP.md](./FIREBASE-SETUP.md) — configure Firebase  
2. `npm run build`  
3. [DEPLOY-STATIC.md](./DEPLOY-STATIC.md) — upload `dist/` to `public_html`

## Domain

Production: **https://hotelshreeharianant.com** (`VITE_SITE_URL` in `.env.local`)

## Hotel details

| Field | Value |
|-------|--------|
| Phone | +91 75790 00878 |
| Email | contact@hotelshreeharianant.com |
| Maps | [Google Maps](https://maps.app.goo.gl/xjqG271XbdQKoUsw9?g_st=iw) |

## Update room photos

Edit `src/lib/images.ts`.

## SEO

Page copy in `src/lib/seo.ts`. Meta tags via `react-helmet-async`. `sitemap.xml` generated on build.
