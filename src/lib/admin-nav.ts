export type AdminNavItem = {
  href: string;
  label: string;
  ready?: boolean;
};

export type AdminNavGroup = {
  title: string;
  items: AdminNavItem[];
};

/** ready:false = shown but "soon" until Phase 1+ screens land */
export const adminNav: AdminNavGroup[] = [
  {
    title: "Overview",
    items: [{ href: "/admin", label: "Dashboard", ready: true }],
  },
  {
    title: "Rozana hisaab",
    items: [
      { href: "/admin/daily", label: "Daily cash & kharcha", ready: true },
    ],
  },
  {
    title: "Make to orders",
    items: [
      { href: "/admin/orders/new", label: "New Order", ready: false },
      { href: "/admin/orders", label: "Orders", ready: false },
      { href: "/admin/payments", label: "Payment Ledger", ready: false },
    ],
  },
  {
    title: "Default values",
    items: [
      { href: "/admin/masters/categories", label: "Categories & Rates", ready: false },
      { href: "/admin/masters/charges", label: "Additional Charges", ready: false },
    ],
  },
  {
    title: "Management",
    items: [
      { href: "/admin/customers", label: "Customers", ready: false },
    ],
  },
  {
    title: "System",
    items: [
      { href: "/admin/settings", label: "Account Settings", ready: false },
    ],
  },
];
