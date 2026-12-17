"use server";

import { revalidatePath } from "next/cache";
import type { DailyEntryType, PaymentMethod } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/activity";
import { dayBounds } from "@/lib/daily-ledger";

export type DailyFormState = {
  ok?: boolean;
  error?: string;
};

const TYPES: DailyEntryType[] = ["EXPENSE", "CASH_OUT", "INCOME", "DELIVERY"];
const METHODS: PaymentMethod[] = [
  "CASH",
  "BANK_TRANSFER",
  "CARD",
  "CHEQUE",
  "OTHER",
];

function parseAmount(raw: string) {
  const n = Math.round(Number(String(raw).replace(/,/g, "")));
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export async function addDailyEntryAction(
  _prev: DailyFormState,
  formData: FormData,
): Promise<DailyFormState> {
  const session = await getSession();
  if (!session) return { error: "Please sign in again" };

  const type = String(formData.get("type") ?? "") as DailyEntryType;
  const category = String(formData.get("category") ?? "").trim();
  const amount = parseAmount(String(formData.get("amount") ?? ""));
  const personName = String(formData.get("personName") ?? "").trim() || null;
  const cardNumber = String(formData.get("cardNumber") ?? "").trim() || null;
  const notes = String(formData.get("notes") ?? "").trim() || null;
  const dateStr = String(formData.get("entryDate") ?? "");
  const methodRaw = String(formData.get("paymentMethod") ?? "CASH");
  const paymentMethod = (METHODS.includes(methodRaw as PaymentMethod)
    ? methodRaw
    : "CASH") as PaymentMethod;

  if (!TYPES.includes(type)) return { error: "Invalid entry type" };
  if (!category) return { error: "Category / detail is required" };
  if (amount == null) return { error: "Enter a valid amount (Rs)" };
  if (!dateStr) return { error: "Date is required" };

  if ((type === "CASH_OUT" || type === "DELIVERY" || type === "INCOME") && !personName) {
    return { error: "Name is required for this entry type" };
  }

  if ((type === "DELIVERY" || type === "INCOME") && !cardNumber) {
    return { error: "Card / order number is required" };
  }

  const entryDate = new Date(`${dateStr}T12:00:00`);

  const entry = await prisma.dailyEntry.create({
    data: {
      entryDate,
      type,
      category,
      amount,
      personName,
      cardNumber,
      paymentMethod,
      notes,
      createdById: session.id,
    },
  });

  await logActivity({
    userId: session.id,
    module: "daily_ledger",
    action: "Add",
    recordId: entry.id,
    description: `${type} Rs ${amount} — ${category}${cardNumber ? ` #${cardNumber}` : ""}`,
  });

  revalidatePath("/admin/daily");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteDailyEntryAction(formData: FormData) {
  const session = await getSession();
  if (!session) return;

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await prisma.dailyEntry.delete({ where: { id } }).catch(() => null);

  await logActivity({
    userId: session.id,
    module: "daily_ledger",
    action: "Delete",
    recordId: id,
    description: `Deleted daily entry ${id}`,
  });

  revalidatePath("/admin/daily");
  revalidatePath("/admin");
}

export async function getDailySummary(dateStr: string) {
  const { start, end } = dayBounds(dateStr);
  const entries = await prisma.dailyEntry.findMany({
    where: { entryDate: { gte: start, lte: end } },
    orderBy: { createdAt: "desc" },
  });

  const sum = (type: DailyEntryType) =>
    entries.filter((e) => e.type === type).reduce((a, e) => a + e.amount, 0);

  const income = sum("INCOME") + sum("DELIVERY");
  const outgoing = sum("EXPENSE") + sum("CASH_OUT");

  return {
    entries,
    totals: {
      expense: sum("EXPENSE"),
      cashOut: sum("CASH_OUT"),
      income: sum("INCOME"),
      delivery: sum("DELIVERY"),
      moneyIn: income,
      moneyOut: outgoing,
      net: income - outgoing,
    },
  };
}
