"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="max-w-sm space-y-4">
      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Parol
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "password-error" : undefined}
          className="field mt-2"
        />
        {state.error && (
          <p id="password-error" role="alert" className="mt-2 text-sm text-red-300">
            {state.error}
          </p>
        )}
      </div>
      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
        {pending ? "Tekshirilmoqda…" : "Kirish"}
      </button>
    </form>
  );
}
