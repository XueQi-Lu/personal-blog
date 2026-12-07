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
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r-[3px] border-line bg-panel lg:flex">
        <div className="flex h-16 items-center gap-3 border-b-[3px] border-line px-5">
          <span className="grid h-9 w-9 place-items-center border-[3px] border-line bg-fg font-manga text-lg text-bg shadow-[3px_3px_0_0_rgb(var(--c-cyan))]">
            雪
          </span>
          <div>
            <p className="font-manga text-[15px] text-fg">管理后台</p>
            <p className="font-display text-[8px] tracking-[0.3em] text-cyan">CONTROL</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5">
          <AdminNav />
        </div>

        <div className="border-t-[3px] border-line p-4">
          <p className="mb-3 truncate text-[11px] text-muted" title={session.email}>
            {session.email}
          </p>
          <div className="flex gap-2">
            <Link
              href="/"
              className="flex-1 border-2 border-line bg-bg-soft px-2 py-1.5 text-center text-[11px] text-fg shadow-comic-sm transition-colors hover:bg-fg hover:text-bg"
            >
              查看站点
            </Link>
            <form action={logoutAction} className="flex-1">
              <button
                type="submit"
                className="w-full border-2 border-cyan bg-bg-soft px-2 py-1.5 text-[11px] text-cyan shadow-comic-sm transition-colors hover:bg-cyan hover:text-bg-soft"
              >
                退出
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 border-b-[3px] border-line bg-bg lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center border-2 border-line bg-fg font-manga text-sm text-bg shadow-[2px_2px_0_0_rgb(var(--c-cyan))]">
              雪
            </span>
            <span className="font-manga text-sm text-fg">管理后台</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className="border-2 border-line bg-panel px-2.5 py-1.5 text-[11px] text-fg">
              站点
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="border-2 border-cyan bg-panel px-2.5 py-1.5 text-[11px] text-cyan">
                退出
              </button>
            </form>
          </div>
        </div>
        <div className="overflow-x-auto border-t-2 border-line/20 px-2 py-2">
          <div className="flex min-w-max gap-1">
            {[
              ["概览", "/admin"],
              ["文章", "/admin/posts"],
              ["分类", "/admin/categories"],
              ["标签", "/admin/tags"],
              ["设置", "/admin/settings"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="border-2 border-transparent px-3 py-1.5 text-xs text-muted hover:border-line hover:bg-panel hover:text-fg"
              >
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
