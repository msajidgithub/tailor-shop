# Rebuild Roadmap: Tailorix-like Admin inside do-some

Independent implementation for **Asif Ladies Tailors**. Reference: [TAILORIX-FEATURE-SPEC.md](./TAILORIX-FEATURE-SPEC.md). Gaps: [GAP-ANALYSIS.md](./GAP-ANALYSIS.md).

**Principle:** Keep the existing bilingual marketing site. Add an `/admin` application in the same Next.js repo, backed by Postgres.

---

## Target architecture

```mermaid
flowchart LR
  Public["Public site /"] --> WhatsApp
  Public -->|"optional later"| API["API / Server Actions"]
  Admin["Admin /admin"] --> API
  API --> DB[(Postgres)]
  API --> Blob[(File storage)]
  Admin --> WA["WhatsApp templates wa.me"]
```

| Piece | Choice |
|-------|--------|
| App | Next.js 16 (existing) |
| Admin UI | `/admin/*` App Router routes |
| Data | Postgres |
| Auth | Session auth + roles (Administrator, Cashier, Manager, Staff, Cutter) |
| Files | Blob storage for fabric/design/product/receipt images |
| Currency | PKR |
| Locale | Admin EN first; Urdu labels optional later |

---

## Phase 0 — Foundations (1 sprint)

- [ ] Postgres schema bootstrap + migrations  
- [ ] Auth (login/logout) and role enum  
- [ ] Admin shell: sidebar matching module groups (Sales / Orders / Finance / …)  
- [ ] Activity log table + write helper  
- [ ] CSRF/session hardening on mutations  
- [ ] Seed: admin user, two shops (Old City Areas, PECHS) from `content.ts`

**Exit criteria:** Can sign in to `/admin` and see empty dashboard.

---

## Phase 1 — MVP shop operations (must-have)

Replace day-to-day Tailorix dependency for booking and money.

### 1A — Customers

- CRUD + search (name/phone)  
- Fields: name, phone, address, registeredAt, bookingCount  
- Link from public `BookingPayload` phone/name when API lands

### 1B — Master data (ladies)

- Garment categories  
- Default measurement charts by size  
- Stitching rates (Rs) per category  
- Additional charges catalog  

Confirm field lists with shop before locking schema.

### 1C — New Order wizard

Mirror Tailorix 5 steps, ladies domain:

1. Customer (new or existing)  
2. Category + size  
3. Measurements (prefill defaults, editable)  
4. Styles, qty, notes, add-ons, optional images  
5. Dates, totals, discount, received, balance → create order + first payment if advance > 0

### 1D — Orders list

- Search/filter by status  
- Status: Confirmed → In Production → Ready → Delivered  
- Order detail, basic invoice print (HTML/PDF)  
- WhatsApp quick message (prefill `wa.me` with order summary)

### 1E — Payments

- Record payment against order  
- Methods: Cash, Bank Transfer, Card, Cheque, Other  
- Ledger + order balance updates  
- Dashboard KPIs: customers, orders, delivered, due balance, revenue

### 1F — Wire public booking (optional in same phase)

- `POST /api/bookings` using existing `BookingPayload`  
- Creates customer + draft/lead order OR notifies admin inbox  
- Keep WhatsApp notify as today

**Exit criteria:** Staff can take a full ladies stitching order, collect advance, print invoice, and mark delivered — without Tailorix.

---

## Phase 2 — Production floor

- [ ] Staff directory (Cutting / Stitching / Other + phone/photo)  
- [ ] Production board stages: Cutting → Stitching → Embroidery → Finishing → QC → Ready → Delivered  
- [ ] Tasks: assign worker, due dates, status Pending/In Progress/On Hold/Completed  
- [ ] Order Processing list (item-level Processing/Complete)  
- [ ] WhatsApp templates CRUD + open log  
- [ ] Worker piece rates by stage × category  

**Exit criteria:** Owner sees who is working which piece and can message status templates.

---

## Phase 3 — POS & inventory (if needed)

Only if the shops sell unstitched/ready stock meaningfully.

- [ ] Products (Unstitched / Ready to wear) + images  
- [ ] POS cart, discount, sale invoice  
- [ ] Sales report  
- [ ] Materials inventory + stock in/out linked to orders when useful  

**Exit criteria:** Counter sales and fabric stock tracked in-app.

---

## Phase 4 — Finance & payroll

- [ ] Expenses + categories + receipt upload  
- [ ] Cashbook (POS + order payments + expenses + payroll)  
- [ ] Profit summary by date range  
- [ ] Management reports + CSV export  
- [ ] Weekly payroll (from completed piece work)  
- [ ] Monthly salary payroll  

**Exit criteria:** Owner can answer “what did we earn/spend this month?” from the app.

---

## Phase 5 — Hardening

- [ ] Full RBAC matrix (module × view/add/edit/delete)  
- [ ] Complete activity logs UI  
- [ ] Account settings  
- [ ] Multi-shop filtering (Old City Areas vs PECHS) on orders/sales  
- [ ] Backups, staging, admin audit review  
- [ ] Optional Urdu admin UI  
- [ ] Optional WhatsApp Business API (beyond `wa.me`)

---

## Suggested initial schema (logical)

Core tables for Phase 1:

- `users`, `roles` / `user_permissions`  
- `shops`  
- `customers`  
- `garment_categories`, `measurement_defaults`, `stitching_rates`, `additional_charges`  
- `orders`, `order_items`, `order_measurements`, `order_styles`, `order_item_charges`  
- `payments`  
- `activity_logs`  
- `media_assets` (polymorphic: order item / product / expense)

Phase 2+: `staff`, `production_tasks`, `whatsapp_templates`, `whatsapp_sends`, `worker_rates`, `payroll_*`, `products`, `sales`, `sale_lines`, `materials`, `inventory_txns`, `expenses`.

Align public `BookingPayload` field names with `orders` / `customers` columns to avoid a second mapping layer.

---

## Non-goals

- Cloning Tailorix PHP or visual design  
- Multi-tenant SaaS for other shops (unless requested later)  
- Replacing the marketing site aesthetics  

---

## Documentation map

| Doc | Use |
|-----|-----|
| [TAILORIX-FEATURE-SPEC.md](./TAILORIX-FEATURE-SPEC.md) | What the reference product does |
| [GAP-ANALYSIS.md](./GAP-ANALYSIS.md) | What we lack today |
| [REBUILD-ROADMAP.md](./REBUILD-ROADMAP.md) | How we build it (this file) |
| [INDEX.md](./INDEX.md) | Entry point |
| [Tailorix-to-do-some-Documentation.docx](./Tailorix-to-do-some-Documentation.docx) | Combined Word export for offline sharing |
