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
            <span className="mx-auto grid h-14 w-14 place-items-center border-[3px] border-line bg-fg font-manga text-2xl text-bg shadow-[4px_4px_0_0_rgb(var(--c-cyan))]">
              雪
            </span>
            <p className="mt-6 font-display text-[10px] tracking-[0.4em] text-cyan">
              ADMIN CONSOLE
            </p>
            <h1 className="mt-2 font-manga text-2xl text-fg">后台登录</h1>
            <p className="mt-1 text-xs text-muted">管理文章、分类与标签</p>
          </div>

          <div className="gradient-frame">
            <div className="bg-bg-soft p-6">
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
