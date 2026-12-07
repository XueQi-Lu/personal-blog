import Link from "next/link";

import { MobileNav } from "@/components/site/MobileNav";
import { SiteNav } from "@/components/site/SiteNav";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import type { SiteInfo } from "@/lib/site";

export function Header({ site }: { site: SiteInfo }) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b-[3px] border-line bg-bg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="group flex items-center gap-3">
            <span className="relative grid h-10 w-10 place-items-center border-[3px] border-line bg-fg font-manga text-xl text-bg shadow-[3px_3px_0_0_rgb(var(--c-cyan))] transition-transform group-hover:-translate-y-0.5">
              雪
            </span>
            <span className="leading-tight">
              <span className="block font-manga text-[16px] leading-none text-fg">
                {site.siteName}
              </span>
              <span className="mt-1 block font-display text-[9px] tracking-[0.22em] text-muted">
                {site.siteNameEn}
              </span>
            </span>
          </Link>

          <SiteNav className="hidden md:flex" />

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/admin"
              className="hidden border-2 border-line bg-panel px-3 py-2 font-display text-[10px] tracking-[0.14em] text-fg shadow-comic-sm transition-colors hover:bg-fg hover:text-bg sm:inline-flex"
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
