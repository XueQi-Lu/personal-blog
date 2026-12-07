import Link from "next/link";

import type { SiteInfo } from "@/lib/site";

export function Footer({ site }: { site: SiteInfo }) {
  return (
    <footer className="mt-20 border-t-[3px] border-line bg-bg-soft pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-manga text-2xl leading-none text-fg">
            {site.siteName}
            <span className="ml-2 font-display text-[10px] tracking-[0.22em] text-muted">
              {site.siteNameEn}
            </span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{site.tagline}</p>
          <p className="mt-5 font-display text-[10px] tracking-[0.26em] text-cyan">
            コードと物語のあいだ
          </p>
        </div>

        <div>
          <p className="eyebrow mb-4 text-fg">NAV / 目次</p>
          <ul className="space-y-2 text-sm">
            {[
              ["首页", "/"],
              ["文章", "/posts"],
              ["分类", "/categories"],
              ["标签", "/tags"],
              ["关于", "/about"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 text-fg/85 transition-colors hover:text-cyan"
                >
                  <span className="h-1.5 w-1.5 bg-line" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-fg">LINKS / 外部</p>
          <ul className="space-y-2 text-sm">
            {site.githubUrl && (
              <li>
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-fg/85 transition-colors hover:text-cyan"
                >
                  <span className="h-1.5 w-1.5 bg-line" aria-hidden />
                  GitHub
                </a>
              </li>
            )}
            {site.twitterUrl && (
              <li>
                <a
                  href={site.twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-fg/85 transition-colors hover:text-cyan"
                >
                  <span className="h-1.5 w-1.5 bg-line" aria-hidden />
                  Twitter / X
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-fg/85 transition-colors hover:text-cyan"
                >
                  <span className="h-1.5 w-1.5 bg-line" aria-hidden />
                  Email
                </a>
              </li>
            )}
            <li>
              <Link href="/admin" className="inline-flex items-center gap-2 text-muted hover:text-cyan">
                <span className="h-1.5 w-1.5 bg-line" aria-hidden />
                管理后台
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-line/25">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 font-display text-[9px] tracking-[0.1em] text-muted sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {site.siteName}. PRINTED WITH NEXT.JS.</p>
          <p className="font-jp tracking-[0.2em]">静かに、しかし確かに</p>
        </div>
      </div>
    </footer>
  );
}
