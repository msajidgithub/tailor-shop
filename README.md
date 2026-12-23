# Asif Ladies Tailors

Bilingual (English / Urdu) marketing website for **Asif Ladies Tailors** — Old City Areas, Karachi — with pickup & delivery booking via WhatsApp.

Facebook: [asifladiestailor](https://www.facebook.com/asifladiestailor/)

## Business details

| Field | Value |
|-------|--------|
| Shop 1 (Old City Areas) | Shop no 6, Al-Hayat Market, Suleman Azad Rd, Agra Taj Colony New Karli · **0321 2360150** |
| Shop 2 (PECHS) | Plot 903-904-C, Block-2 PECHS · **0348 0276736** |
| Heritage | 40+ years |
| Hours | Mon–Sat 9 AM–8 PM · Sun 10 AM–3 PM |

Edit shops in [`src/lib/content.ts`](src/lib/content.ts).

## Run locally

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Admin (Phase 0)

- URL: [http://localhost:3000/admin](http://localhost:3000/admin)
- Login: `admin` / `Demo123@`
- Local DB: SQLite via `DATABASE_URL` in `.env` (see `.env.example`)

## Features (v1)

- Attractive brand landing page (charcoal / white stitch / steel)
- EN ↔ اردو language toggle with RTL
- Services, pickup & delivery, gallery, visit/map
- Booking form opens WhatsApp with a prefilled message
- Floating WhatsApp button

## Future booking API (1B)

The form uses a stable `BookingPayload` in `src/lib/content.ts`. Later you can:

1. `POST /api/bookings` with the same fields
2. Store in Postgres
3. Keep WhatsApp as an optional notify

See comments in [`src/components/BookingForm.tsx`](src/components/BookingForm.tsx) and [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts).

## Admin product docs (Tailorix → do-some)

We audited Technomide **Tailorix** (https://dressyideas.technomide.com/) as a feature reference to build our **own** shop admin inside this project (not a dependency on Tailorix).

| Doc | Description |
|-----|-------------|
| [docs/INDEX.md](docs/INDEX.md) | Documentation entry point |
| [docs/TAILORIX-FEATURE-SPEC.md](docs/TAILORIX-FEATURE-SPEC.md) | Full module / field / flow audit |
| [docs/GAP-ANALYSIS.md](docs/GAP-ANALYSIS.md) | Marketing site vs full shop ERP |
| [docs/REBUILD-ROADMAP.md](docs/REBUILD-ROADMAP.md) | Phased `/admin` rebuild plan |
| [docs/Tailorix-to-do-some-Documentation.docx](docs/Tailorix-to-do-some-Documentation.docx) | Combined Word export |

## Deploy

Live (Vercel Hobby): **[https://asiftailor.vercel.app](https://asiftailor.vercel.app)**

```bash
npm run build
npm start
```

Or deploy with the Vercel CLI:

```bash
vercel deploy --prod
```

Project: `asiftailor` (Hobby). After you connect GitHub in the Vercel dashboard (Login Connection), pushes to `master` redeploy automatically.

## Photos

Drop real images under `public/images/` — see [`public/images/README.md`](public/images/README.md).
