# Tailorix Feature Specification (Reference Audit)

**Source audited:** https://dressyideas.technomide.com/ (product brand: **Tailorix** by Technomide)  
**Purpose:** Blueprint for rebuilding equivalent shop-management capabilities inside the **do-some** project (Asif Ladies Tailors) — **without** depending on Tailorix / Technomide.  
**Audit date:** 2026-11-16  
**Demo role observed:** Admin (`demoadmin`)

This document describes what Tailorix does today. It is **not** a license to copy their code or UI assets. Use it as a product requirements reference for our own Next.js implementation.

---

## 1. Product summary

Tailorix is a **multi-module tailor shop ERP / POS admin panel** (PHP). It covers:

- Ready-to-wear / unstitched **POS sales**
- **Made-to-order** stitching workflow (measurements → styles → production → delivery)
- **Payments**, cashbook, expenses, profit
- **Inventory** of materials
- **Staff / worker rates** and payroll
- **WhatsApp** customer messaging templates
- **RBAC** users, roles, permissions, activity logs

Currency throughout: **PKR (Rs)**.

---

## 2. Information architecture (navigation)

| Section | Screens | Routes (reference) |
|---------|---------|-------------------|
| Dashboard | Overview KPIs + 13-month chart | `/` (`index.php`) |
| Point of sales | Sales, Sales Report, Products | `sales.php`, `sales-report.php`, `products.php` |
| Make to orders | New Order, Order Processing, Orders, Payment Ledger, Production Board, WhatsApp Templates | `new-order.php`, `order-processing.php`, `orders.php`, `payments.php`, `production-board.php`, `whatsapp-templates.php` |
| Inventory & Materials | Inventory Management | `inventories.php` |
| Payroll & Wages | Worker Rates, Weekly Payroll, Monthly Payroll | `worker-rates.php`, `worker-weekly-payroll.php`, `staff-monthly-payroll.php` |
| Finance & Accounts | Expenses, Cashbook, Profit Summary, Management Reports | `expenses.php`, `cashbook.php`, `profit-summary.php`, `reports.php` |
| Default Values | Measurements, Stitching Rates, Additional Charges | `default-sizes.php`, `stitching-rates.php`, `additional-charges.php` |
| Management | Customers, Staff | `customers.php`, `staff.php` |
| System | User Management, Activity Logs, Account Settings | `user-management.php`, `activity-logs.php`, `settings.php` |

Auth: `signin.php` / `signout.php`.

---

## 3. Dashboard

### KPI cards observed

| Metric | Notes |
|--------|--------|
| Customers | Total + recurring customers |
| Total orders | Count of MTO orders |
| Delivered | Plus “Ready to deliver” and “In process” subcounts |
| Total staff | Split: Cutting staff / Stitching staff |
| Total orders + sales (Rs) | Combined revenue figure |
| Order due balance (Rs) | Outstanding receivables on orders |

### Chart

- **Business Overview** — sales and order performance for the **last 13 months**.

---

## 4. Point of sales

### 4.1 Sales (`sales.php`)

POS cart for selling catalog products.

**Capabilities**

- Filter chips: **All**, **Unstitched**, **Ready to wear**
- Search by item name
- Product list with image, category, rate; add-to-cart
- Cart table: Product, Rate, Quantity, Total
- Discount field
- Totals: Total → Discount → Grand Total
- Submit sale (CSRF-protected)

### 4.2 Sales Report (`sales-report.php`)

- Search by Invoice #
- Table: Invoice #, Items, Bill Amount, Discount, Net Amount, Date
- **Purchase Details** expand/action per row

### 4.3 Products (`products.php`)

Catalog CRUD for POS stock.

**Capabilities**

- Tabs/filters: **Unstitched**, **Ready to wear**
- Inline edit of rates/fields; bulk **Update**
- Product image upload (JPG/PNG, max 5 MB)
- Delete product (permission-gated; Urdu error messages for forbidden/CSRF/not found)
- New product row support

---

## 5. Make-to-order (core stitching flow)

### 5.1 New Order wizard (`new-order.php`)

Five-step wizard. Query params track progress (e.g. `Step`, `CustomerID`, `Category`, `Size`).

#### Step 1 — Customer info

| Field | Required |
|-------|----------|
| Customer Name | Yes |
| Phone Number | Yes |
| Address | No |

Also:

- **Existed Customer** — search by name or mobile; pick from **Recently Added Customer** list
- Creates/links customer record before continuing

#### Step 2 — Stitching category

Multi-select garment categories with default size radios:

| Category | Size options (demo) |
|----------|---------------------|
| Qameez | S, M, L, XL |
| Shalwar | S, M, L, XL |
| Pajama | S, M, L, XL |
| Sherwani | S, M, L, XL |
| Shirt | S, M, L, XL |
| Pent | 32–46 (even) |
| Coat | 32–44 (even) |
| Waistcoat | 34–44 (even) |
| Jawarcoat | (category only) |
| Princecoat | 32–44 (even) |

Actions: **Start Over**, **Next**.

> **do-some note:** Asif Ladies Tailors needs **ladies** garment categories (e.g. kameez, shalwar, blouse, lehenga, maxi, trouser) — not a copy of this men’s set.

#### Step 3 — Measurements

Per selected category, numeric measurement fields prefilled from **Default Values → Measurements** for the chosen size. Example for **Qameez**:

- Length, Shoulder, Sleeves, Chest, Tummy, Hip, Neck, Cuff, Arm Hole, Elbow  
- Actions: **Clear Values**, **Back**, **Next**

#### Step 4 — Styles & quantity

Per garment line (quantity − / +):

**Qameez style fields (example)**

| Field | Options |
|-------|---------|
| Fitting | Normal, Loose, Fitted |
| Collar Type | Sherwani, Square/Round/Full Sherwani, Italian, Cross, Pakistani, Shirt Collar, Round Neck |
| Collar Size | 0.5–2.75 inch |
| Front Placket | Single / Double |
| Front Placket Size | 0.5–1.5 inch |
| Front Pocket | No / Yes |
| Side Pocket | 1 / 2 Side Pockets |
| Bottom Style | Square / Round |
| Cuff Style | Square, Round, Round Sleeves, Double, Cut |
| Cuff Size | 0.5–3 inch |
| Button Style | Plain, Fancy, Metal, Wooden, Ring, Ribit |
| Additional Note | Free text |
| Additional Charges | Pick from catalog (modal/sidebar) |

**Images (optional):** Fabric, Design, Reference — JPG/PNG/WEBP, max 5 MB each.

#### Step 5 — Submit order

| Field | Notes |
|-------|--------|
| Add Extra Item | Add another garment line |
| Booking Date | Required (default today) |
| Delivery Date | Required (demo default +10 days) |
| Total Amount | Required |
| Discount | Optional |
| Received | Advance payment |
| Balance | Auto / required |
| Submit Order | Final create |

Sidebar on order screens also lists **Include Additional Charges** catalog items (title + Rs).

### 5.2 Order Processing (`order-processing.php`)

Floor/queue view for items in production.

- Search: Name / Phone / Order #
- Table: Order Number, Booking Date, Delivery Date, Item, Category, Quantity, Status
- Per-row status select: **Processing** ↔ **Complete**
- Pagination

### 5.3 Orders (`orders.php`)

Master order list / CRM for MTO.

- Search: Name / Phone / Order # / Category
- Filters/badges: Pending, Completed, Ready to Delivery
- Table: S No., Order #, Actions, Customer Name, Items, Date, Delivery, Status
- Actions: **Invoice**, **Order Details**, **Payments**, **WhatsApp**
- Invoice preview/print (modal + “open in new tab”)
- Order status messaging hooks: Order Confirmed, In Production, Ready for Delivery, Delivered, Payment Reminder
- Pagination

**Order lifecycle (observed statuses)**

1. Order Confirmed / Pending  
2. In Production / Processing  
3. Ready for Delivery / Ready to Delivery  
4. Delivered / Completed  

### 5.4 Payment Ledger (`payments.php`)

- Summary cards: payment count, total received, filters
- **Save Payment** form:
  - Order (dropdown shows #, customer, balance)
  - Payment Date, Amount
  - Method: Cash, Bank Transfer, Card, Cheque, Other
  - Reference No., Remarks
- Ledger table: ID, Date, Order, Customer, Method, Received By, Amount, Actions (Edit / Delete / Print)
- Filters: search (Order / Customer / Phone), From/To dates

### 5.5 Production Board (`production-board.php`)

Kanban-style **Production Workflow Board**.

**Stages (columns / move targets)**

Cutting → Stitching → Embroidery → Finishing → Quality Check → Ready → Delivered

**Add Production Task**

| Field | Notes |
|-------|--------|
| Order Item | Required — links to order line |
| Production Stage | Required |
| Assigned Worker | Staff list by role |
| Start Date | |
| Task Due Date | |
| Task Status | Pending, In Progress, On Hold, Completed |
| Notes | |

Per card: Move to stage, Edit, Delete, WhatsApp. Summary cards for overdue / completed counts.

### 5.6 WhatsApp Templates (`whatsapp-templates.php`)

Editable templates:

1. Order Confirmed  
2. Order In Production  
3. Ready for Delivery  
4. Order Delivered  
5. Payment Reminder  

Also: send/open log table (ID, Opened At, Order, Phone, Template, Status, Message, Opened By), filter by template, search, activate/deactivate.

---

## 6. Inventory & materials (`inventories.php`)

**Materials & Current Stock** + **Recent Inventory Transactions**.

### Material fields

| Field | Notes |
|-------|--------|
| Material / Item Name | Required |
| Category | e.g. Fabric, Buttons (filterable) |
| Unit | Meter, Yard, Piece, Roll, Box, Pack, Kg, Set, Other |
| Opening Stock | |
| Minimum / Maximum Stock | Alerts / suggested purchase |
| Purchase Rate | |
| Supplier Name | |
| Notes | |
| Status | Active / Archived |

### Stock transactions

Types: Purchase / Stock In, Usage / Stock Out, Return to Stock, Waste / Damaged, Manual Adjustment (+/−).  
Fields: Quantity, Rate, Date, Order Number (optional), Reference, Remarks.

Table shows current stock, min/max, suggested purchase, stock level, stock value, supplier, actions (Stock In, Use Stock, Edit, Archive, Delete).

---

## 7. Payroll & wages

### 7.1 Worker Rates (`worker-rates.php`)

- Per staff: Payment Type (Weekly / Monthly), Monthly Salary, Effective From, Active
- Piece rates table: Worker, Stage, Category, Rate / Piece, Status
- Add rate: Worker, Production Stage, Garment Category, Rate Per Piece

### 7.2 Weekly Payroll (`worker-weekly-payroll.php`)

- Select weekly worker + Week Starting Monday  
- **Load Completed Work** from production tasks  
- Bonus, Deduction, Advance  
- Payment Status (Draft / Paid), Payment Date, Method, Reference, Notes  
- Save / Print / Edit  
- History: Gross, Net, Tasks, Status

### 7.3 Monthly Payroll (`staff-monthly-payroll.php`)

- Select monthly staff + Salary Month  
- Load Salary from compensation setup  
- Table: Basic Salary, Net Salary, Status, Payment Date  
- Links to Compensation Setup / Weekly Payroll

---

## 8. Finance & accounts

### 8.1 Expenses (`expenses.php`)

Categories observed: Electricity, Gas, Internet and Phone, Marketing, Miscellaneous, Office Supplies, Repair and Maintenance, Shop Rent, Tailoring Material, Tea and Refreshment, Transport.

Fields: Date, Category, Amount, Title, Payment Method, Reference, Vendor, Receipt (image/PDF), Notes.  
Filter From/To, category, search. CRUD + print.

### 8.2 Cashbook (`cashbook.php`)

Unified money movement ledger.

- Filters: From/To, Direction (Income / Outgoing / both), Source, Search  
- Sources: POS Sale, Order Payment, Business Expense, Weekly Payroll, Monthly Payroll  
- Columns: Date, Type, Source, Description, Party, Method, Reference, Income, Outgoing, Balance  
- Export CSV, Print

### 8.3 Profit Summary (`profit-summary.php`)

Date range → Generate Summary.  
Columns: Date, POS Sales, Order Payments, Income, Expenses, Weekly Wages, Monthly Salaries, Outgoing, Profit / Loss.  
Export CSV, Print.

### 8.4 Management Reports (`reports.php`)

Date presets: Today, This Week, This Month, Custom Range.  
Sections: Complete Overview, Tailoring Orders, POS Sales, Payments, Expenses, Payroll, Inventory, Quality Checks, Alterations.  
Excel-oriented exports / print. Order section shows Gross, Discount, Net, Received, Balance, etc.

---

## 9. Default values (master data)

### 9.1 Measurements (`default-sizes.php`)

Default measurement grids per garment family, by size (S/M/L/XL or numeric). Used to prefill New Order Step 3.

Families in demo: Qameez, Shalwar, Pajama, Sherwani, Shirt, Pent, Coat, Waistcoat, Princecoat.

Measurement columns vary by garment (Length, Shoulder, Sleeves, Chest, Tummy, Hip, Neck, Cuff, Arm Hole, Elbow, Bottom, Waist, Thigh, etc.).

### 9.2 Stitching Rates (`stitching-rates.php`)

| Category | Editable Rate (Rs) |
|----------|-------------------|
| Qameez, Shalwar, Straight Pajama, Pent Pajama, Sherwani, Shirt, Pent, Coat, Waistcoat, Princecoat, Jawarcoat | Update batch |

### 9.3 Additional Charges (`additional-charges.php`)

Catalog of title + charges (e.g. embroidery, designing cut, buttons). Add new / edit existing. Attached on order Step 4/5.

---

## 10. Management

### 10.1 Customers (`customers.php`)

- Search: Name / Phone  
- Table: Customer Name, Phone, Address, Registered Date, # Bookings  
- More Details drill-down  
- Created automatically from New Order Step 1

### 10.2 Staff (`staff.php`)

- Categories: **Cutting Staff**, **Stitching Staff**, **Other**
- Fields: Image, Full Name, Phone  
- Card/list UI with Edit / Delete / More Details  
- Used by Production Board and Worker Rates

---

## 11. System

### 11.1 User Management (`user-management.php`)

**Roles:** Administrator, Cashier, Cutter, Manager, Staff  

**User fields:** Full Name, Email, Username, Password, Role, Status (Active/Inactive)

**Permission matrix:** per module × View / Add / Edit / Delete  

Modules include (non-exhaustive): dashboard, sales, sales_report, products, orders, payments, production_board, whatsapp_templates, inventory, worker_rates, plus payroll/finance/settings equivalents.

### 11.2 Activity Logs (`activity-logs.php`)

Columns: ID, Date & Time, User, Module, Action, Record, Description, IP Address  

Filters: user, module, action (Add, Edit, Delete, Login, Logout, Export, Print, WhatsApp, Permissions, Attendance, …), date range, search.

### 11.3 Account Settings (`settings.php`)

Personal: Name, Email, Username.  
Credentials: New Password + Current Password. Update Setting.

---

## 12. Cross-cutting concerns

| Concern | How Tailorix handles it |
|---------|-------------------------|
| Auth | Username/password session; sign-in gate on all admin pages |
| CSRF | Hidden `csrf_token` on mutating forms |
| Currency | Rs / PKR |
| Messaging | WhatsApp deep links + editable templates + open log |
| Documents | Invoice preview/print; CSV export on cashbook/profit |
| Media | Product images; order fabric/design/reference; expense receipts |
| Audit | Activity logs with IP |
| RBAC | Role + fine-grained module permissions |
| Search | Most list screens have sticky search + pagination |
| Language | UI mostly English; some operator alerts in Roman Urdu |

---

## 13. Entity relationship (logical)

```mermaid
erDiagram
  User ||--o{ ActivityLog : performs
  Role ||--o{ User : has
  Customer ||--o{ Order : places
  Order ||--|{ OrderItem : contains
  Order ||--o{ Payment : receives
  OrderItem ||--o{ Measurement : has
  OrderItem ||--o{ StyleOptions : has
  OrderItem ||--o{ ProductionTask : tracked_by
  Staff ||--o{ ProductionTask : assigned
  Staff ||--o{ WorkerRate : priced_by
  Staff ||--o{ WeeklyPayroll : paid_weekly
  Staff ||--o{ MonthlyPayroll : paid_monthly
  Product ||--o{ SaleLine : sold_as
  Sale ||--|{ SaleLine : contains
  Material ||--o{ InventoryTxn : adjusted_by
  AdditionalCharge ||--o{ OrderItem : applied_to
```

---

## 14. Out of scope for copy

Do **not** reuse Tailorix/Technomide:

- PHP source, assets, CSS brand tokens, logos
- Their hosted tenant data or demo credentials in production
- Exact proprietary UI chrome

Rebuild with our own design system (navy / gold / magenta from the Asif marketing site), Next.js App Router, and ladies-tailoring domain language.
