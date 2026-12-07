"use client";

import { useActionState } from "react";

import { loginAction } from "@/lib/actions/auth";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, null);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="label">
          邮箱 / EMAIL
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
          密码 / PASSWORD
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
          className="border border-cyan/60 bg-cyan/10 px-3 py-2 font-mono text-[11px] text-cyan"
        >
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
        {pending ? "验证中…" : "登录后台"}
      </button>

      <p className="pt-1 text-center font-mono text-[9px] leading-relaxed text-muted/70">
        单用户后台 · 会话通过 httpOnly cookie 签名保存
      </p>
    </form>
  );
}
