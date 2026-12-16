import type { Metadata } from "next";
import "./admin.css";

/** Admin reads cookies/session — opt out of instant-nav validation for Phase 0. */
export const instant = false;

export const metadata: Metadata = {
  title: "Admin | Asif Ladies Tailors",
  description: "Shop admin for Asif Ladies Tailors",
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="admin-body">{children}</div>;
}
