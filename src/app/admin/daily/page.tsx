import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession } from "@/lib/auth";
import {
  DAILY_ENTRY_LABELS,
  formatPkr,
  todayInputValue,
} from "@/lib/daily-ledger";
import { deleteDailyEntryAction, getDailySummary } from "./actions";
import { DailyEntryForm } from "./DailyEntryForm";

export const instant = false;

type Props = {
  searchParams: Promise<{ date?: string }>;
};

export default async function DailyLedgerPage({ searchParams }: Props) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const params = await searchParams;
  const date = params.date && /^\d{4}-\d{2}-\d{2}$/.test(params.date)
    ? params.date
    : todayInputValue();

  const { entries, totals } = await getDailySummary(date);

  return (
    <AdminShell
      title="Rozana Hisaab"
      userName={session.name}
      userRole={session.role}
    >
      <form className="admin-date-bar" method="get">
        <label htmlFor="date">
          Date / تاریخ
          <input id="date" name="date" type="date" defaultValue={date} />
        </label>
        <button type="submit" className="admin-btn">
          Show day
        </button>
        <Link className="admin-link-btn" href={`/admin/daily?date=${todayInputValue()}`}>
          Aaj / Today
        </Link>
      </form>

      <div className="admin-kpi-grid">
        <div className="admin-kpi">
          <small>Paisay aaye (Income + Delivery)</small>
          <strong>{formatPkr(totals.moneyIn)}</strong>
        </div>
        <div className="admin-kpi">
          <small>Kharcha</small>
          <strong>{formatPkr(totals.expense)}</strong>
        </div>
        <div className="admin-kpi">
          <small>Paisay diye (Cash out)</small>
          <strong>{formatPkr(totals.cashOut)}</strong>
        </div>
        <div className="admin-kpi">
          <small>Net (In − Out)</small>
          <strong>{formatPkr(totals.net)}</strong>
        </div>
      </div>

      <div className="admin-card">
        <h2>Nayi entry / Add entry</h2>
        <p>
          Chai, khana, fakir, staff advance, customer payment, ya kapray delivery —
          sab yahan likho. Card/order number delivery aur income par zaroori hai.
        </p>
        <DailyEntryForm defaultDate={date} />
      </div>

      <div className="admin-card">
        <h2>Aaj ki list — {date}</h2>
        {entries.length === 0 ? (
          <p>Is din ki koi entry nahi.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Detail</th>
                  <th>Name</th>
                  <th>Card #</th>
                  <th>Method</th>
                  <th>Amount</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {entries.map((e) => (
                  <tr key={e.id}>
                    <td>
                      <span className={`admin-pill type-${e.type.toLowerCase()}`}>
                        {DAILY_ENTRY_LABELS[e.type].en}
                      </span>
                    </td>
                    <td>
                      {e.category}
                      {e.notes ? (
                        <div className="admin-muted">{e.notes}</div>
                      ) : null}
                    </td>
                    <td>{e.personName ?? "—"}</td>
                    <td>{e.cardNumber ?? "—"}</td>
                    <td>{e.paymentMethod.replace("_", " ")}</td>
                    <td className="admin-amount">{formatPkr(e.amount)}</td>
                    <td>
                      <form action={deleteDailyEntryAction}>
                        <input type="hidden" name="id" value={e.id} />
                        <button type="submit" className="admin-btn-text">
                          Delete
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
