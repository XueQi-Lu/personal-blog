"use client";

import { useActionState } from "react";

import { loginAction } from "@/lib/actions/auth";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, null);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="label">
          邮箱
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          placeholder="admin@example.com"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="password" className="label">
          密码
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="••••••••"
          className="field"
        />
      </div>

      {state?.error && (
        <p
          role="alert"
          className="note !border-accent/30 !bg-accent/10 px-3 py-2 text-[12.5px] text-accent"
        >
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
        {pending ? "验证中…" : "登录后台"}
      </button>

      <p className="pt-1 text-center text-[11.5px] leading-relaxed text-muted">
        单用户后台 · 会话通过 httpOnly cookie 签名保存
      </p>
    </form>
  );
}
