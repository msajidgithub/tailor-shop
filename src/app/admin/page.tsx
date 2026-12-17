import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

function formatPkr(n: number) {
  return `Rs ${n.toLocaleString("en-PK")}`;
}

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const [customerCount, orderCount, deliveredCount, dueAgg, revenueAgg] =
    await Promise.all([
      prisma.customer.count(),
      prisma.order.count(),
      prisma.order.count({ where: { status: "DELIVERED" } }),
      prisma.order.aggregate({ _sum: { balance: true } }),
      prisma.order.aggregate({
        _sum: { totalAmount: true },
        where: { status: { not: "CANCELLED" } },
      }),
    ]);

  const due = dueAgg._sum.balance ?? 0;
  const revenue = revenueAgg._sum.totalAmount ?? 0;

  return (
    <AdminShell
      title="Dashboard"
      userName={session.name}
      userRole={session.role}
    >
      <div className="admin-kpi-grid">
        <div className="admin-kpi">
          <small>Customers</small>
          <strong>{customerCount.toLocaleString()}</strong>
        </div>
        <div className="admin-kpi">
          <small>Total orders</small>
          <strong>{orderCount.toLocaleString()}</strong>
        </div>
        <div className="admin-kpi">
          <small>Delivered</small>
          <strong>{deliveredCount.toLocaleString()}</strong>
        </div>
        <div className="admin-kpi">
          <small>Order due balance</small>
          <strong>{formatPkr(due)}</strong>
        </div>
        <div className="admin-kpi">
          <small>Orders total (gross)</small>
          <strong>{formatPkr(revenue)}</strong>
        </div>
      </div>

      <div className="admin-card">
        <h2>Rozana hisaab live</h2>
        <p>
          Daily cash &amp; kharcha:{" "}
          <a href="/admin/daily" style={{ fontWeight: 700, textDecoration: "underline" }}>
            /admin/daily
          </a>
          {" "}
          — chai, fakir, staff advances, customer payments, deliveries with card
          numbers. Next: full New Order wizard.
        </p>
      </div>
    </AdminShell>
  );
}
