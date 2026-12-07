import Link from "next/link";

import { MobileNav } from "@/components/site/MobileNav";
import { SiteNav } from "@/components/site/SiteNav";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import type { SiteInfo } from "@/lib/site";

export function Header({ site }: { site: SiteInfo }) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/20 bg-bg/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="group flex items-center gap-3">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan/80 via-violet/70 to-pink/80 font-jp text-lg font-bold text-[#04070f] shadow-[0_0_18px_-2px_rgba(56,232,255,0.6)]">
              雪
              <span className="absolute -inset-1 -z-10 rounded-xl bg-cyan/20 blur-md transition-opacity group-hover:opacity-100" />
            </span>
            <span className="leading-tight">
              <span className="block font-jp text-[15px] font-bold tracking-wide text-fg">
                {site.siteName}
              </span>
              <span className="block text-[10px] tracking-[0.28em] text-muted">
                {site.siteNameEn}
              </span>
            </span>
          </Link>

          <SiteNav className="hidden md:flex" />

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/admin"
              className="hidden rounded-xl border border-line/30 px-3 py-2 text-xs text-muted transition-colors hover:border-cyan/50 hover:text-cyan sm:inline-flex"
            >
              ADMIN
            </Link>
          </div>
        </div>
      </header>
      <MobileNav />
    </>
  );
}
