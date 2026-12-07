import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

import { LoginForm } from "@/app/admin/login/LoginForm";
import { Background } from "@/components/site/Background";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "登录", robots: { index: false } };

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <>
      <Background />
      <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan/80 via-violet/70 to-pink/80 font-jp text-xl font-bold text-[#04070f] shadow-[0_0_24px_-4px_rgba(56,232,255,0.7)]">
              雪
            </span>
            <p className="mt-5 font-display text-[11px] tracking-[0.45em] text-cyan/60">
              ADMIN CONSOLE
            </p>
            <h1 className="mt-2 font-jp text-2xl font-bold text-fg">后台登录</h1>
            <p className="mt-1 text-xs text-muted">管理文章、分类与标签</p>
          </div>

          <div className="gradient-frame">
            <div className="bg-bg-soft/95 p-6">
              <LoginForm />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-[11px] text-muted/80">
            <Link href="/" className="transition-colors hover:text-cyan">
              ← 返回站点
            </Link>
            <span className="font-jp tracking-[0.2em]">関係者以外立入禁止</span>
          </div>
        </div>
      </div>
    </>
  );
}
