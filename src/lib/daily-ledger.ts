import type { DailyEntryType } from "@prisma/client";

export const DAILY_ENTRY_LABELS: Record<
  DailyEntryType,
  { en: string; ur: string }
> = {
  EXPENSE: { en: "Expense (Kharcha)", ur: "خرچہ" },
  CASH_OUT: { en: "Cash out (Paisay diye)", ur: "پیسے دیے / نکالے" },
  INCOME: { en: "Income (Paisay aaye)", ur: "پیسے آئے" },
  DELIVERY: { en: "Delivery (Kapray diye)", ur: "کپڑے دیے" },
};

export const EXPENSE_CATEGORIES = [
  "Chai / Tea",
  "Khana / Food",
  "Fakir / Charity",
  "Transport",
  "Utilities",
  "Shop supplies",
  "Other",
] as const;

export const CASH_OUT_CATEGORIES = [
  "Staff advance",
  "Owner draw",
  "Petty cash given",
  "Other",
] as const;

export const INCOME_CATEGORIES = [
  "Order payment",
  "Advance / Booking",
  "Balance on delivery",
  "Alteration",
  "Other",
] as const;

export const DELIVERY_CATEGORIES = [
  "Full delivery",
  "Partial delivery",
  "Alteration return",
] as const;

export function categoriesForType(type: DailyEntryType): readonly string[] {
  switch (type) {
    case "EXPENSE":
      return EXPENSE_CATEGORIES;
    case "CASH_OUT":
      return CASH_OUT_CATEGORIES;
    case "INCOME":
      return INCOME_CATEGORIES;
    case "DELIVERY":
      return DELIVERY_CATEGORIES;
  }
}

/** Local calendar day bounds (server TZ = machine TZ). */
export function dayBounds(dateStr: string) {
  const start = new Date(`${dateStr}T00:00:00`);
  const end = new Date(`${dateStr}T23:59:59.999`);
  return { start, end };
}

export function todayInputValue() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function formatPkr(n: number) {
  return `Rs ${n.toLocaleString("en-PK")}`;
}
