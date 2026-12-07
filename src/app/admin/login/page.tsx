import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

import { LoginForm } from "@/app/admin/login/LoginForm";
import { Background } from "@/components/site/Background";
import { MissionPatch } from "@/components/site/MissionPatch";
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
            <MissionPatch id="patch-login" className="mx-auto h-16 w-16 text-fg/70" />
            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.36em] text-cyan">
              ADMIN CONSOLE
            </p>
            <h1 className="mt-2 font-display text-2xl text-fg">后台登录</h1>
            <p className="mt-1 font-mono text-[10px] text-muted">管理文章、分类与标签</p>
          </div>

          <div className="blueprint panel overflow-hidden">
            <div className="flex items-center justify-between border-b border-line/20 px-4 py-2 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
              <span>AUTH / ACCESS</span>
              <span className="flex items-center gap-1 text-cyan">
                <span className="signal-pulse h-1 w-1 bg-cyan" aria-hidden />
                SECURE
              </span>
            </div>
            <div className="p-6">
              <LoginForm />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-muted/70">
            <Link href="/" className="transition-colors hover:text-cyan">
              ← 返回站点
            </Link>
            <span>RESTRICTED / 01</span>
          </div>
        </div>
      </div>
    </>
  );
}
