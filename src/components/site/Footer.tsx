import Link from "next/link";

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
    <footer className="relative mt-20 border-t border-line/40 bg-bg-soft/80 pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative grid h-9 w-9 place-items-center border border-line/60 bg-fg font-display text-sm text-bg">
                雪
                <span className="absolute -right-1 -top-1 h-1.5 w-1.5 bg-cyan" aria-hidden />
              </span>
              <div>
                <p className="font-display text-lg leading-none text-fg">{site.siteName}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-muted">
                  {site.siteNameEn} {"// COLOPHON"}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="stamp">
                <span className="signal-pulse h-1.5 w-1.5 bg-cyan" aria-hidden />
                SYS / ONLINE
              </span>
              <span className="stamp !border-line/35 !text-muted">REV C</span>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4 text-fg">MANIFEST / 目次</p>
            <ul className="space-y-2">
              {NAV.map(([label, href], i) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 font-mono text-xs text-fg/80 transition-colors hover:text-cyan"
                  >
                    <span className="text-[8px] text-muted/60">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-3 bg-line/30 transition-all group-hover:w-5 group-hover:bg-cyan" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-fg">EXTERNAL / 链</p>
            <ul className="space-y-2">
              {site.githubUrl && (
                <li>
                  <a
                    href={site.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-xs text-fg/80 transition-colors hover:text-cyan"
                  >
                    <span className="h-1.5 w-1.5 bg-line/40 transition-colors group-hover:bg-cyan" aria-hidden />
                    GitHub <span aria-hidden>↗</span>
                  </a>
                </li>
              )}
              {site.twitterUrl && (
                <li>
                  <a
                    href={site.twitterUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-xs text-fg/80 transition-colors hover:text-cyan"
                  >
                    <span className="h-1.5 w-1.5 bg-line/40 transition-colors group-hover:bg-cyan" aria-hidden />
                    Twitter / X <span aria-hidden>↗</span>
                  </a>
                </li>
              )}
              {site.email && (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group inline-flex items-center gap-2 font-mono text-xs text-fg/80 transition-colors hover:text-cyan"
                  >
                    <span className="h-1.5 w-1.5 bg-line/40 transition-colors group-hover:bg-cyan" aria-hidden />
                    Email
                  </a>
                </li>
              )}
              <li>
                <Link
                  href="/admin"
                  className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-cyan"
                >
                  <span className="h-1.5 w-1.5 bg-line/40 transition-colors group-hover:bg-cyan" aria-hidden />
                  管理后台 <span aria-hidden>↗</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/20 pt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.siteName}. TRANSMISSION END.</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>LAT 34.05</span>
            <span>LON 118.24</span>
            <span className="text-cyan">SEQ {year}.{month}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
