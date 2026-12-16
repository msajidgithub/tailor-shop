"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { loginAction, type LoginState } from "../actions";

const initial: LoginState = {};

export function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/admin";
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <div className="admin-login-card">
      <h1>Welcome back</h1>
      <p className="sub">Sign in to Asif Ladies Tailors admin</p>

      {state.error ? <div className="admin-error">{state.error}</div> : null}

      <form action={formAction}>
        <input type="hidden" name="next" value={next} />
        <div className="admin-field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            autoComplete="username"
            required
            placeholder="admin"
          />
        </div>
        <div className="admin-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            placeholder="••••••••"
          />
        </div>
        <button className="admin-btn" type="submit" disabled={pending}>
          {pending ? "Signing in…" : "Let me enter"}
        </button>
      </form>

      <p className="admin-hint">
        Seeded demo: <strong>admin</strong> / <strong>Demo123@</strong>
      </p>
    </div>
  );
}
