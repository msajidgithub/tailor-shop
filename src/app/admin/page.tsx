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
        <h2>Phase 0 ready</h2>
        <p>
          Admin auth, shops, ladies garment masters, and dashboard shell are
          live. Next: Customers → New Order wizard → Orders → Payments (Phase 1
          MVP).
        </p>
      </div>
    </AdminShell>
  );
}
