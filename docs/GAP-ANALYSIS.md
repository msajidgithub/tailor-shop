# Gap Analysis: Tailorix vs do-some (Asif Ladies Tailors)

**do-some today:** Next.js 16 marketing site — bilingual landing, WhatsApp booking form, two shops.  
**Tailorix reference:** Full tailor-shop admin ERP (POS + MTO + finance + payroll).

Goal: close the operational gap **inside do-some**, without using Tailorix hosting or code.

---

## 1. What do-some already has

| Area | Status | Location |
|------|--------|----------|
| Public brand landing | Done | `src/app/page.tsx`, section components |
| EN / Urdu + RTL | Done | `LanguageProvider`, `messages/*` |
| Shop locations & phones | Done | `src/lib/content.ts` |
| Services / pickup-delivery marketing | Done | `Services`, `PickupDelivery` |
| Gallery | Done | `Gallery`, `public/images/` |
| Booking form → WhatsApp | Done | `BookingForm`, `whatsapp.ts` |
| Stable `BookingPayload` shape | Partial | Comments in content/booking for future API |
| Deployed marketing site | Done | asiftailor.vercel.app |

---

## 2. Capability matrix

| Capability | Tailorix | do-some now | Gap |
|------------|----------|-------------|-----|
| Admin login / sessions | Yes | No | Critical |
| Role-based permissions | Yes | No | Critical |
| Customer CRM | Yes | Implicit (WhatsApp only) | Critical |
| Made-to-order intake (measurements, styles) | Yes | No (name/phone/service text only) | Critical |
| Order list + statuses | Yes | No | Critical |
| Invoice print | Yes | No | High |
| Payment ledger / advances / balance | Yes | No | Critical |
| Production board / worker assignment | Yes | No | High |
| WhatsApp templates + send log | Templates + log | One-off `wa.me` prefill | Medium |
| POS (ready / unstitched products) | Yes | No | Medium (optional for ladies shop) |
| Product catalog with images | Yes | Gallery only (marketing) | Medium |
| Inventory / materials | Yes | No | Medium |
| Stitching rate master | Yes | No | High |
| Default measurement charts | Yes | No | High |
| Additional charges catalog | Yes | No | High |
| Staff directory by role | Yes | No | High |
| Weekly / monthly payroll | Yes | No | Later |
| Expenses | Yes | No | Later |
| Cashbook | Yes | No | Later |
| Profit summary | Yes | No | Later |
| Management reports / CSV | Yes | No | Later |
| Activity audit log | Yes | No | Later |
| Multi-shop support | Single tenant UI | Two shops on marketing site | Decide in schema |
| Ladies garment domain | Men’s demo categories | Ladies brand | Adapt, don’t copy |

---

## 3. Booking form vs New Order wizard

Current public booking fields (approx.): shop, name, phone, service, notes → WhatsApp message.

Tailorix New Order captures:

1. Customer identity (or existing customer lookup)  
2. Garment categories + size presets  
3. Full measurement sheet  
4. Style options + qty + fabric/design images + add-ons  
5. Booking/delivery dates, total, discount, advance, balance  

**Gap:** Public form is lead-gen; Tailorix is shop-floor order of record. do-some needs an **admin order system** first; public form can later `POST` into the same `bookings`/`orders` table (as already foreshadowed in README “Future booking API”).

---

## 4. Domain adaptation (ladies vs Tailorix demo)

Do **not** ship men’s Qameez/Sherwani as defaults. For Asif Ladies Tailors, plan master data such as:

| Master | Suggested starting set |
|--------|------------------------|
| Garment categories | Kameez, Shalwar, Blouse, Trouser/Pent, Maxi/Gown, Lehenga, Dupatta/work, Kids suit, Alteration |
| Measurement fields | Per category (bust, waist, hip, length, shoulder, sleeves, etc.) |
| Style options | Neckline, sleeves, daman, ghera, slit, lining, embroidery level |
| Staff roles | Cutting, Stitching, Embroidery/Finishing, Front desk |
| POS (if needed) | Unstitched fabric packets, ready-made suits, accessories |

Exact lists should be confirmed with the shop owners before coding masters.

---

## 5. Architecture gap

| Layer | Tailorix | Target for do-some |
|-------|----------|-------------------|
| Stack | PHP + MySQL (inferred) | Next.js App Router + API routes / server actions |
| DB | Server DB | Postgres (aligns with README future plan) |
| Auth | Custom session | Auth.js / Clerk / similar + RBAC tables |
| Files | Local uploads | Vercel Blob / S3-compatible |
| Public site | Separate from admin | Same repo: `/` marketing, `/admin` app |
| WhatsApp | Templates + open | Keep wa.me; optionally Business API later |

---

## 6. Priority of gaps (for planning)

1. **Auth + Customers + Orders + Payments** — run the shop without Tailorix  
2. **Measurement/style masters + invoice** — replace paper/Tailorix intake  
3. **Production board + staff rates** — floor visibility  
4. **Finance (expenses, cashbook, profit)** — owner reporting  
5. **POS + inventory + payroll** — if volume justifies  

See [REBUILD-ROADMAP.md](./REBUILD-ROADMAP.md) for phased delivery.
