"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNav } from "@/lib/admin-nav";
import { business } from "@/lib/content";
import { logoutAction } from "@/app/admin/actions";

type Props = {
  title: string;
  userName: string;
  userRole: string;
  children: React.ReactNode;
};

export function AdminShell({ title, userName, userRole, children }: Props) {
  const pathname = usePathname() ?? "";

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Image
            src={business.logo}
            alt=""
            width={42}
            height={42}
            priority
          />
          <div className="admin-brand-text">
            <strong>Asif Admin</strong>
            <span>Ladies Tailors</span>
          </div>
        </div>

        <nav className="admin-nav" aria-label="Admin">
          {adminNav.map((group) => (
            <div key={group.title} className="admin-nav-group">
              <p className="admin-nav-title">{group.title}</p>
              {group.items.map((item) => {
                const active =
                  pathname.length > 0 &&
                  (item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.ready === false ? "/admin" : item.href}
                    className={[
                      active ? "active" : "",
                      item.ready === false ? "soon" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    title={
                      item.ready === false
                        ? "Coming in next MVP steps"
                        : undefined
                    }
                  >
                    <span>{item.label}</span>
                    {item.ready === false ? (
                      <span className="admin-badge">Soon</span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-foot">
          <div className="admin-user">
            {userName}
            <br />
            <span style={{ opacity: 0.7 }}>{userRole}</span>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="admin-btn admin-btn-ghost">
              Sign out
            </button>
          </form>
          <Link href="/" style={{ fontSize: "0.78rem", opacity: 0.7, padding: "0 0.35rem" }}>
            ← Public site
          </Link>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <h1>{title}</h1>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
