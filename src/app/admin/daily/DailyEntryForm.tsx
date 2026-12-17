"use client";

import { useActionState, useMemo, useState } from "react";
import type { DailyEntryType } from "@prisma/client";
import {
  addDailyEntryAction,
  type DailyFormState,
} from "./actions";
import {
  DAILY_ENTRY_LABELS,
  categoriesForType,
} from "@/lib/daily-ledger";

const initial: DailyFormState = {};

const TYPES: DailyEntryType[] = ["EXPENSE", "CASH_OUT", "INCOME", "DELIVERY"];

type Props = {
  defaultDate: string;
};

export function DailyEntryForm({ defaultDate }: Props) {
  const [type, setType] = useState<DailyEntryType>("EXPENSE");
  const [state, formAction, pending] = useActionState(
    addDailyEntryAction,
    initial,
  );

  const categories = useMemo(() => categoriesForType(type), [type]);
  const needsName = type === "CASH_OUT" || type === "INCOME" || type === "DELIVERY";
  const needsCard = type === "INCOME" || type === "DELIVERY";

  return (
    <form action={formAction} className="admin-form-grid">
      <input type="hidden" name="entryDate" value={defaultDate} />

      {state.error ? <div className="admin-error">{state.error}</div> : null}
      {state.ok ? (
        <div className="admin-success">Saved — entry add ho gaya.</div>
      ) : null}

      <div className="admin-field">
        <label htmlFor="type">Type</label>
        <select
          id="type"
          name="type"
          value={type}
          onChange={(e) => setType(e.target.value as DailyEntryType)}
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {DAILY_ENTRY_LABELS[t].en}
            </option>
          ))}
        </select>
      </div>

      <div className="admin-field">
        <label htmlFor="category">Detail / Category</label>
        <input
          id="category"
          name="category"
          list="category-suggestions"
          required
          placeholder={
            type === "EXPENSE"
              ? "e.g. Chai / Tea"
              : type === "CASH_OUT"
                ? "e.g. Staff advance"
                : "e.g. Balance on delivery"
          }
        />
        <datalist id="category-suggestions">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>

      <div className="admin-field">
        <label htmlFor="amount">Amount (Rs)</label>
        <input
          id="amount"
          name="amount"
          type="number"
          min={1}
          step={1}
          required
          placeholder="500"
        />
      </div>

      {needsName ? (
        <div className="admin-field">
          <label htmlFor="personName">
            {type === "CASH_OUT" ? "Kis ne liye? (Name)" : "Customer name"}
          </label>
          <input
            id="personName"
            name="personName"
            required
            placeholder={type === "CASH_OUT" ? "Staff / person name" : "Customer"}
          />
        </div>
      ) : (
        <div className="admin-field">
          <label htmlFor="personName">Name (optional)</label>
          <input id="personName" name="personName" placeholder="Optional" />
        </div>
      )}

      {needsCard ? (
        <div className="admin-field">
          <label htmlFor="cardNumber">Card / Order number</label>
          <input
            id="cardNumber"
            name="cardNumber"
            required
            placeholder="e.g. 1452"
          />
        </div>
      ) : (
        <div className="admin-field">
          <label htmlFor="cardNumber">Card / Order # (optional)</label>
          <input id="cardNumber" name="cardNumber" placeholder="Optional" />
        </div>
      )}

      <div className="admin-field">
        <label htmlFor="paymentMethod">Payment method</label>
        <select id="paymentMethod" name="paymentMethod" defaultValue="CASH">
          <option value="CASH">Cash</option>
          <option value="BANK_TRANSFER">Bank transfer</option>
          <option value="CARD">Card</option>
          <option value="CHEQUE">Cheque</option>
          <option value="OTHER">Other</option>
        </select>
      </div>

      <div className="admin-field admin-field-wide">
        <label htmlFor="notes">Notes</label>
        <input id="notes" name="notes" placeholder="Optional note" />
      </div>

      <div className="admin-form-actions">
        <button type="submit" className="admin-btn" disabled={pending}>
          {pending ? "Saving…" : "Add entry"}
        </button>
      </div>
    </form>
  );
}
