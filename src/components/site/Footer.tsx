import Link from "next/link";

import {
  Airplane,
  BookmarkDoodle,
  Heart,
  Star,
  WaveRule,
} from "@/components/site/Doodles";
import type { SiteInfo } from "@/lib/site";

const NAV: [string, string][] = [
  ["首页", "/"],
  ["文章", "/posts"],
  ["分类", "/categories"],
  ["标签", "/tags"],
  ["关于", "/about"],
];

export function Footer({ site }: { site: SiteInfo }) {
  const year = new Date().getFullYear();
  const month = String(new Date().getMonth() + 1).padStart(2, "0");

  return (
    <footer className="relative mt-20 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
      <WaveRule className="mx-auto h-3 w-full max-w-6xl px-4 text-azure/45 sm:px-6" />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="flex items-center justify-center gap-3 text-center">
          <Star className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span className="font-brush text-[22px] leading-none text-fg sm:text-[26px]">
            「{site.tagline}」
          </span>
          <Star className="h-3.5 w-3.5 shrink-0 text-azure" />
        </p>

        <div className="mt-9 grid gap-8 sm:grid-cols-3">
          <div className="card-flat relative p-5">
            <span aria-hidden className="tape tape-blue absolute -left-4 -top-2 h-5 w-16 rotate-[-8deg]" />
            <p className="eyebrow text-fg">目次</p>
            <ul className="mt-3 space-y-1.5">
              {NAV.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-[14px] text-fg/80 transition-colors hover:text-accent"
                  >
                    <span className="h-px w-4 bg-line/25 transition-all group-hover:w-6 group-hover:bg-accent" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-flat relative p-5">
            <span aria-hidden className="tape absolute -right-3 -top-2 h-5 w-16 rotate-[7deg]" />
            <p className="eyebrow text-fg">去处</p>
            <ul className="mt-3 space-y-1.5 text-[14px]">
              {site.githubUrl && (
                <li>
                  <a
                    href={site.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-fg/80 transition-colors hover:text-accent"
                  >
                    <Heart className="h-3 w-3 text-accent/70" /> GitHub <span aria-hidden>↗</span>
                  </a>
                </li>
              )}
              {site.twitterUrl && (
                <li>
                  <a
                    href={site.twitterUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-fg/80 transition-colors hover:text-accent"
                  >
                    <Heart className="h-3 w-3 text-accent/70" /> Twitter / X <span aria-hidden>↗</span>
                  </a>
                </li>
              )}
              {site.email && (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 text-fg/80 transition-colors hover:text-accent"
                  >
                    <Heart className="h-3 w-3 text-accent/70" /> 写信给我
                  </a>
                </li>
              )}
              <li>
                <a
                  href="/feed.xml"
                  className="inline-flex items-center gap-2 text-fg/80 transition-colors hover:text-accent"
                >
                  <Heart className="h-3 w-3 text-accent/70" /> RSS 订阅
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
                >
                  <BookmarkDoodle className="h-3 w-3" /> 管理后台 <span aria-hidden>↗</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="note relative p-5">
            <p className="eyebrow text-fg">今日小结</p>
            <p className="mt-3 text-[14px] leading-relaxed text-fg/80">
              {site.description}
            </p>
            <p className="hand mt-4 flex items-center gap-2 text-[17px] text-accent">
              <Airplane className="h-4 w-4" /> make it happen.
            </p>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-dashed border-line/20 pt-4 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.siteName} · 慢慢来，会很快。
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px]">
            <span>lat 34.05</span>
            <span>lon 118.24</span>
            <span className="text-accent">no.{year}.{month}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
