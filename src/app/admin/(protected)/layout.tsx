import Link from "next/link";

import { AdminNav } from "@/components/admin/AdminNav";
import { Background } from "@/components/site/Background";
import { Airplane, Sparkle, Star } from "@/components/site/Doodles";
import { logoutAction } from "@/lib/actions/auth";
import { requireSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "后台", robots: { index: false } };

const MOBILE_LINKS: [string, string][] = [
  ["概览", "/admin"],
  ["文章", "/admin/posts"],
  ["分类", "/admin/categories"],
  ["标签", "/admin/tags"],
  ["设置", "/admin/settings"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();

  return (
    <div className="relative min-h-screen">
      <Background edgeText={false} />

      {/* 深蓝侧栏 ---------------------------------------------------- */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col bg-nav text-[#f2eee2] lg:flex">
        <div className="flex items-center gap-3 px-4 pb-3 pt-5">
          <span className="relative grid h-10 w-10 place-items-center rounded-full border border-[#f2eee2]/25 bg-[#f2eee2]/10 font-brush text-[17px]">
            雪
            <Star className="absolute -right-1 -top-1 h-3 w-3 text-accent" />
          </span>
          <div className="min-w-0">
            <p className="font-brush text-[17px] leading-none">管理后台</p>
            <p className="hand mt-1 truncate text-[15px] text-[#f2eee2]/50">control room</p>
          </div>
        </div>

        <div className="mx-4 mb-2 flex items-center justify-between border-y border-dashed border-[#f2eee2]/20 py-1.5 text-[11px] text-[#f2eee2]/50">
          <span className="hand text-[15px]">今天也在记账</span>
          <span className="flex items-center gap-1 text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            <span className="hand text-[15px]">live</span>
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3">
          <AdminNav />
        </div>

        <div className="relative px-4 pb-4 pt-2">
          <Airplane className="pointer-events-none absolute right-3 top-0 h-6 w-6 rotate-[18deg] text-[#f2eee2]/25" />
          <p className="truncate text-[11.5px] text-[#f2eee2]/50" title={session.email}>
            {session.email}
          </p>
          <div className="mt-2 flex gap-2">
            <Link
              href="/"
              className="flex-1 rounded-full border border-[#f2eee2]/25 px-2 py-1.5 text-center text-[12.5px] transition-colors hover:border-[#f2eee2]/60 hover:bg-[#f2eee2]/10"
            >
              查看站点
            </Link>
            <form action={logoutAction} className="flex-1">
              <button
                type="submit"
                className="w-full rounded-full bg-accent px-2 py-1.5 text-[12.5px] text-[#fff6ef] transition-opacity hover:opacity-90"
              >
                退出
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* 移动端顶栏 -------------------------------------------------- */}
      <div className="sticky top-0 z-30 border-b border-line/20 bg-bg/95 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-nav text-[#f2eee2]">
              雪
              <Sparkle className="absolute -right-1 -top-1 h-3 w-3 text-accent" />
            </span>
            <span className="font-brush text-[17px] text-fg">管理后台</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className="pill pill-ink shrink-0">
              站点
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="btn-primary !px-3 !py-1.5 text-[12.5px]">
                退出
              </button>
            </form>
          </div>
        </div>
        <div className="overflow-x-auto px-2 py-2">
          <div className="flex min-w-max gap-1.5">
            {MOBILE_LINKS.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-line/20 bg-panel px-3 py-1.5 text-[13px] text-muted transition-colors hover:border-azure hover:text-fg"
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
