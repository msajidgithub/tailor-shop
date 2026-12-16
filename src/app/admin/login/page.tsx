import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="admin-login-page">
      <Suspense
        fallback={
          <div className="admin-login-card">
            <h1>Welcome back</h1>
            <p className="sub">Loading…</p>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
