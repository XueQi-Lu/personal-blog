import Link from "next/link";

import { MobileNav } from "@/components/site/MobileNav";
import { SiteNav } from "@/components/site/SiteNav";
import { StickerBadge } from "@/components/site/StickerBadge";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { Sparkle, Star } from "@/components/site/Doodles";
import type { SiteInfo } from "@/lib/site";

export function Header({ site }: { site: SiteInfo }) {
  const date = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replaceAll("/", ".");

  return (
    <>
      <header className="sticky top-0 z-40 bg-bg/95 backdrop-blur-md">
        <div className="hidden border-b border-line/[0.08] md:block">
          <div className="mx-auto flex h-8 max-w-6xl items-center justify-between gap-4 px-6 text-[12px] text-muted">
            <span className="flex items-center gap-2">
              <Star className="h-3 w-3 text-accent" />
              <span className="hand tracking-wide">日常观察 · daily notes</span>
            </span>
            <span className="hand hidden min-w-0 truncate text-azure lg:block">
              {site.tagline}
            </span>
            <span className="flex items-center gap-3 font-mono text-[11px]">
              <span>{date}</span>
              <span className="text-azure">no.07</span>
            </span>
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <span className="relative shrink-0">
              <StickerBadge className="h-11 w-11 drop-shadow-[0_6px_10px_rgba(60,62,74,0.28)] transition-transform group-hover:-rotate-6" />
              <span className="absolute -right-1.5 -top-1.5 h-2 w-2 rounded-full bg-accent" aria-hidden />
            </span>
            <span className="min-w-0 leading-none">
              <span className="block truncate font-brush text-[26px] leading-none text-fg">
                {site.siteName}
              </span>
              <span className="mt-1.5 block truncate font-hand text-[15px] leading-none tracking-wide text-muted">
                {site.siteNameEn} · notebook
              </span>
            </span>
          </Link>

          <SiteNav className="hidden md:flex" />

          <div className="flex items-center gap-2">
            <Sparkle className="mr-1 hidden h-4 w-4 text-accent/70 lg:block" aria-hidden />
            <ThemeToggle />
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-line/20 bg-panel px-3 py-1.5 text-[12px] text-fg transition-colors hover:border-accent hover:text-accent"
            >
              后台 <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <svg
            viewBox="0 0 1200 6"
            preserveAspectRatio="none"
            className="h-1.5 w-full text-line/45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden
          >
            <path d="M0 3.4c120-2.2 240 2.6 360 1.2s240-3.4 360-1.6 240 3.2 360 1.2" />
          </svg>
        </div>
      </header>
      <MobileNav />
    </>
  );
}
