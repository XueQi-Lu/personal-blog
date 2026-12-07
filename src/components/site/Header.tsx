import Link from "next/link";

import { MobileNav } from "@/components/site/MobileNav";
import { SiteNav } from "@/components/site/SiteNav";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import type { SiteInfo } from "@/lib/site";

export function Header({ site }: { site: SiteInfo }) {
  const stamp = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replaceAll("/", ".");

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/50 bg-bg/90 backdrop-blur-md">
        <div className="hidden border-b border-line/15 md:block">
          <div className="mx-auto flex h-7 max-w-6xl items-center justify-between px-6 font-mono text-[9px] uppercase tracking-[0.28em] text-muted">
            <span className="flex items-center gap-2">
              <span className="signal-pulse h-1.5 w-1.5 bg-cyan" aria-hidden />
              SYS ONLINE
            </span>
            <span className="tracking-[0.34em] text-line/60">MISSION LOG // REV C</span>
            <span className="flex items-center gap-4">
              <span>33.9°N 118.2°W</span>
              <span>{stamp}</span>
            </span>
          </div>
        </div>

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <span className="relative grid h-10 w-10 shrink-0 place-items-center border border-line/70 bg-fg text-bg transition-transform group-hover:-translate-y-0.5">
              <span className="font-display text-[15px] leading-none">雪</span>
              <span className="absolute -right-1 -top-1 h-2 w-2 bg-cyan" aria-hidden />
              <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-cyan/70" aria-hidden />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-[15px] leading-none text-fg">
                {site.siteName}
              </span>
              <span className="mt-1 block truncate font-mono text-[8.5px] uppercase tracking-[0.26em] text-muted">
                {site.siteNameEn} {"// PERSONAL LOG"}
              </span>
            </span>
          </Link>

          <SiteNav className="hidden md:flex" />

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/admin"
              className="hidden items-center gap-1.5 border border-line/50 bg-panel px-2.5 py-2 font-mono text-[9px] tracking-[0.18em] text-fg transition-colors hover:border-cyan hover:text-cyan sm:inline-flex"
            >
              ADMIN <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>
      </header>
      <MobileNav />
    </>
  );
}
