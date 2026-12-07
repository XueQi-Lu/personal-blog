import Link from "next/link";

import type { SiteInfo } from "@/lib/site";

export function Footer({ site }: { site: SiteInfo }) {
  return (
    <footer className="mt-24 border-t border-line/20 bg-bg-soft/40 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-jp text-lg font-bold text-fg">
            {site.siteName}
            <span className="ml-2 text-xs font-normal tracking-[0.3em] text-muted">
              {site.siteNameEn}
            </span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{site.tagline}</p>
          <p className="mt-5 font-jp text-[11px] tracking-[0.4em] text-cyan/50">
            コードと物語のあいだ
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs tracking-[0.25em] text-muted">ナビ / NAV</p>
          <ul className="space-y-2.5 text-sm">
            {[
              ["首页", "/"],
              ["文章", "/posts"],
              ["分类", "/categories"],
              ["标签", "/tags"],
              ["关于", "/about"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-fg/75 transition-colors hover:text-cyan">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs tracking-[0.25em] text-muted">リンク / LINKS</p>
          <ul className="space-y-2.5 text-sm">
            {site.githubUrl && (
              <li>
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-fg/75 transition-colors hover:text-cyan"
                >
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
                  className="text-fg/75 transition-colors hover:text-cyan"
                >
                  Twitter / X
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-fg/75 transition-colors hover:text-cyan"
                >
                  Email
                </a>
              </li>
            )}
            <li>
              <Link href="/admin" className="text-fg/50 transition-colors hover:text-cyan">
                管理后台
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-muted/85 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {site.siteName}. Built with Next.js.</p>
          <p className="font-jp tracking-[0.3em]">静かに、しかし確かに</p>
        </div>
      </div>
    </footer>
  );
}
