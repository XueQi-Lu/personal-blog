import Link from "next/link";

import { AdminNav } from "@/components/admin/AdminNav";
import { Background } from "@/components/site/Background";
import { logoutAction } from "@/lib/actions/auth";
import { requireSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "后台", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();

  return (
    <div className="relative min-h-screen">
      <Background />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line/40 bg-panel/95 lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-line/25 px-4">
          <span className="relative grid h-9 w-9 place-items-center border border-line/60 bg-fg font-display text-sm text-bg">
            雪
            <span className="absolute -right-1 -top-1 h-1.5 w-1.5 bg-cyan" aria-hidden />
          </span>
          <div>
            <p className="font-display text-[13px] leading-none text-fg">管理后台</p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.24em] text-cyan">
              CONTROL / ADMIN
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-line/15 px-4 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
          <span>SYS CONSOLE</span>
          <span className="flex items-center gap-1 text-cyan">
            <span className="signal-pulse h-1 w-1 bg-cyan" aria-hidden />
            LIVE
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-2.5 py-4">
          <AdminNav />
        </div>

        <div className="border-t border-line/25 p-3">
          <p className="mb-2 truncate font-mono text-[10px] text-muted" title={session.email}>
            {session.email}
          </p>
          <div className="flex gap-2">
            <Link
              href="/"
              className="flex-1 border border-line/40 bg-bg-soft px-2 py-1.5 text-center font-mono text-[9px] uppercase tracking-[0.08em] text-fg transition-colors hover:border-cyan hover:text-cyan"
            >
              查看站点
            </Link>
            <form action={logoutAction} className="flex-1">
              <button
                type="submit"
                className="w-full border border-cyan/50 bg-bg-soft px-2 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-cyan transition-colors hover:bg-cyan hover:text-bg-soft"
              >
                退出
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 border-b border-line/40 bg-bg/95 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="relative grid h-8 w-8 place-items-center border border-line/60 bg-fg font-display text-xs text-bg">
              雪
              <span className="absolute -right-1 -top-1 h-1.5 w-1.5 bg-cyan" aria-hidden />
            </span>
            <span className="font-display text-sm text-fg">管理后台</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="border border-line/40 bg-panel px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-fg"
            >
              站点
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="border border-cyan/50 bg-panel px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-cyan"
              >
                退出
              </button>
            </form>
          </div>
        </div>
        <div className="overflow-x-auto border-t border-line/15 px-2 py-2">
          <div className="flex min-w-max gap-1">
            {[
              ["01", "概览", "/admin"],
              ["02", "文章", "/admin/posts"],
              ["03", "分类", "/admin/categories"],
              ["04", "标签", "/admin/tags"],
              ["05", "设置", "/admin/settings"],
            ].map(([code, label, href]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-1.5 border border-transparent px-2.5 py-1.5 font-mono text-[10px] text-muted hover:border-line/30 hover:bg-panel hover:text-fg"
              >
                <span className="text-[8px] text-muted/50">{code}</span>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:pl-60">
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
