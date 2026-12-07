import type { CSSProperties } from "react";
import Link from "next/link";

import { PostCard } from "@/components/site/PostCard";
import { SmartImage } from "@/components/site/SmartImage";
import { getCategoriesWithCounts, getLatestPosts, getStats, getTagsWithCounts } from "@/lib/posts";
import { getSite } from "@/lib/site";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [site, posts, categories, tags, stats] = await Promise.all([
    getSite(),
    getLatestPosts(6),
    getCategoriesWithCounts(),
    getTagsWithCounts(),
    getStats(),
  ]);

  const topTags = tags.filter((t) => t._count.posts > 0).slice(0, 12);
  const year = new Date().getFullYear();

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* ---------------------------------------------------------------- */}
      {/* Full-bleed manga hero                                            */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative -mx-4 -mt-8 overflow-hidden border-b-[3px] border-line bg-[#17130f] sm:-mx-6">
        <div className="absolute inset-0">
          {site.heroImage ? (
            <div className="hero-plate absolute inset-0 overflow-hidden">
              <SmartImage
                src={site.heroImage}
                alt=""
                priority
                sizes="100vw"
                className="h-full w-full object-cover object-center"
              />
            </div>
          ) : (
            <div className="halftone absolute inset-0 bg-[#17130f]" />
          )}
          <div className="absolute inset-0 bg-[#17130f]/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#17130f] via-[#17130f]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17130f] via-transparent to-transparent sm:hidden" />
          <div className="speed-lines absolute inset-0 opacity-35" />
          <div className="absolute inset-0 halftone opacity-25 mix-blend-screen" />
        </div>

        <span
          aria-hidden
          className="fx sfx-float pointer-events-none absolute right-4 top-6 z-10 text-4xl opacity-90 sm:right-10 sm:top-10 sm:text-6xl"
          style={{ "--sfx-rotate": "10deg" } as CSSProperties}
        >
          ドン!
        </span>

        <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:py-20">
          <div className="min-w-0">
            <p className="eyebrow text-[#f5efe2]/70">
              <span className="h-2 w-2 bg-cyan" aria-hidden />
              MANGA / LOG / {year}
            </p>

            <h1 className="hero-title mt-4 text-[2.9rem] sm:text-6xl lg:text-[4.6rem]">
              在<span className="accent">霓虹</span>与
              <br />
              代码之间
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#f5efe2]/75 sm:text-[15px]">
              {site.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/posts" className="btn-primary">
                阅读文章
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 border-[3px] border-[#f5efe2] px-4 py-2 text-sm font-bold text-[#f5efe2] shadow-[3px_3px_0_0_rgb(var(--c-cyan))] transition-transform hover:-translate-y-0.5 hover:bg-[#f5efe2] hover:text-[#17130f]"
              >
                关于我
              </Link>
              <div className="ml-1 flex items-center gap-2">
                {site.githubUrl && (
                  <a
                    href={site.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="grid h-10 w-10 place-items-center border-2 border-[#f5efe2]/60 text-[#f5efe2]/80 transition-colors hover:border-[#f5efe2] hover:bg-[#f5efe2] hover:text-[#17130f]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.9c-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.34 1.12 2.91.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.38 9.38 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
                    </svg>
                  </a>
                )}
                {site.email && (
                  <a
                    href={`mailto:${site.email}`}
                    aria-label="Email"
                    className="grid h-10 w-10 place-items-center border-2 border-[#f5efe2]/60 text-[#f5efe2]/80 transition-colors hover:border-[#f5efe2] hover:bg-[#f5efe2] hover:text-[#17130f]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Speech bubble + identity */}
          <div className="relative min-w-0">
            <div className="speech px-4 py-3.5 text-fg sm:px-5 sm:py-4">
              <p className="font-manga text-base leading-snug sm:text-lg">
                「把喜欢的事情，
                <br />
                用认真一点的方式做下去。」
              </p>
              <p className="mt-2 font-display text-[10px] tracking-[0.2em] text-muted">
                — {site.siteNameEn || site.siteName}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <span className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden border-[3px] border-[#f5efe2] bg-[#17130f] shadow-[4px_4px_0_0_rgb(var(--c-cyan))]">
                <SmartImage
                  src={site.avatarUrl || "/avatar.webp"}
                  alt={`${site.siteName} avatar`}
                  sizes="64px"
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="min-w-0">
                <p className="truncate font-manga text-xl text-[#f5efe2]">{site.siteName}</p>
                <p className="mt-0.5 truncate font-display text-[10px] tracking-[0.24em] text-[#f5efe2]/65">
                  {site.siteNameEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Shortcut strip: borrowed from the reference's pill bar, rebuilt
            as a printed index band. */}
        <div className="relative z-10 grid grid-cols-2 gap-[3px] border-t-[3px] border-line bg-line sm:grid-cols-4">
          {[
            ["文章", stats.posts, "/posts"],
            ["分类", stats.categories, "/categories"],
            ["标签", stats.tags, "/tags"],
            ["关于", "ME", "/about"],
          ].map(([label, count, href]) => (
            <Link
              key={String(href)}
              href={String(href)}
              className="group flex items-center justify-between gap-2 bg-bg px-4 py-3 transition-colors hover:bg-panel"
            >
              <span className="font-manga text-sm text-fg group-hover:text-cyan">
                {label}
              </span>
              <span className="flex items-center gap-2">
                <span className="font-manga text-lg leading-none text-cyan">
                  {typeof count === "number" ? String(count).padStart(2, "0") : count}
                </span>
                <span className="font-display text-xs text-muted transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Magazine grid: 3 columns on desktop                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="grid gap-6 lg:grid-cols-[208px_minmax(0,1fr)_236px] lg:gap-7">
        {/* Left rail ---------------------------------------------------- */}
        <aside className="order-3 space-y-5 lg:order-1">
          <div className="panel p-4">
            <p className="eyebrow text-cyan">DATA / 記録</p>
            <dl className="mt-3 divide-y-2 divide-line/15">
              {[
                ["文章", stats.posts],
                ["分类", stats.categories],
                ["标签", stats.tags],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-2 py-2 first:pt-0 last:pb-0">
                  <dt className="text-xs tracking-wider text-muted">{label}</dt>
                  <dd className="font-manga text-2xl leading-none text-fg">
                    {String(value).padStart(2, "0")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {categories.length > 0 && (
            <div className="panel p-4">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-fg">カテゴリ</p>
                <Link href="/categories" className="font-display text-[10px] text-muted hover:text-cyan">
                  ALL →
                </Link>
              </div>
              <ul className="mt-3 space-y-1.5">
                {categories.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="group flex items-center justify-between gap-2 border-b border-line/10 py-1.5 text-[13px] text-fg/85 transition-colors hover:text-cyan"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="h-2 w-2 shrink-0 bg-cyan/80 transition-transform group-hover:rotate-45" aria-hidden />
                        <span className="truncate">{cat.name}</span>
                      </span>
                      <span className="shrink-0 font-display text-[10px] text-muted">
                        {String(cat._count.posts).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="panel p-4">
            <p className="eyebrow text-fg">LINKS / 外部</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {site.githubUrl && (
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 border-2 border-line bg-bg-soft px-2 py-1.5 font-display text-[10px] tracking-wider text-fg shadow-comic-sm transition-colors hover:bg-fg hover:text-bg"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.9c-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.34 1.12 2.91.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.38 9.38 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
                  </svg>
                  GITHUB
                </a>
              )}
              {site.email && (
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-1.5 border-2 border-line bg-bg-soft px-2 py-1.5 font-display text-[10px] tracking-wider text-fg shadow-comic-sm transition-colors hover:bg-fg hover:text-bg"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  EMAIL
                </a>
              )}
              <Link
                href="/about"
                className="col-span-2 border-2 border-line bg-bg-soft px-2 py-1.5 text-center font-display text-[10px] tracking-wider text-fg shadow-comic-sm transition-colors hover:bg-cyan hover:text-bg-soft"
              >
                关于本站 →
              </Link>
            </div>
          </div>

          <div className="panel halftone-soft bg-cyan p-4 text-bg-soft">
            <p className="font-display text-[10px] tracking-[0.24em] text-bg-soft/80">
              READER NOTE
            </p>
            <p className="mt-2 font-manga text-lg leading-tight">
              偶尔写代码，
              <br />
              偶尔看番。
            </p>
          </div>
        </aside>

        {/* Main column --------------------------------------------------- */}
        <div className="order-1 min-w-0 space-y-7 lg:order-2">
          <div className="flex items-end justify-between gap-4 border-b-[3px] border-line pb-3">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center border-2 border-line bg-fg text-bg shadow-comic-sm">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 4h11l3 3v13H5zM8 9h8M8 13h8M8 17h5" />
                </svg>
              </span>
              <div>
                <p className="eyebrow text-cyan">最新記事 / NEW</p>
                <h2 className="mt-1 font-manga text-2xl text-fg sm:text-3xl">最新文章</h2>
              </div>
            </div>
            <Link
              href="/posts"
              className="shrink-0 border-2 border-line bg-panel px-2.5 py-1.5 font-display text-[10px] tracking-wider text-fg shadow-comic-sm transition-colors hover:bg-fg hover:text-bg"
            >
              全部 →
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="panel py-16 text-center">
              <p className="font-manga text-lg text-muted">まだ記事がありません</p>
              <p className="mt-2 text-sm text-muted/85">
                运行 `npm run db:seed` 或登录后台发布第一篇文章。
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {posts.map((post, i) => (
                <PostCard
                  key={post.id}
                  post={post}
                  priority={i < 2}
                  className="panel-pop"
                />
              ))}
            </div>
          )}

          <Link
            href="/posts"
            className="group flex items-center justify-between gap-4 border-[3px] border-line bg-panel px-5 py-4 shadow-comic transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_rgb(var(--c-cyan))]"
          >
            <div>
              <p className="font-display text-[10px] tracking-[0.24em] text-cyan">ARCHIVE</p>
              <p className="mt-1 font-manga text-xl text-fg">查看全部文章归档</p>
              <p className="mt-0.5 text-xs text-muted">
                共 {stats.posts} 篇 · 按时间浏览
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center border-[3px] border-line bg-fg font-display text-lg text-bg transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* Right rail ---------------------------------------------------- */}
        <aside className="order-2 space-y-5 lg:order-3">
          {posts.length > 0 && (
            <div className="panel p-4">
              <p className="eyebrow text-cyan">INDEX / 目次</p>
              <ol className="mt-3 space-y-3">
                {posts.slice(0, 5).map((post, i) => (
                  <li key={post.id}>
                    <Link href={`/posts/${post.slug}`} className="group flex gap-2.5">
                      <span className="font-manga text-lg leading-none text-cyan/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="line-clamp-2 block text-[13px] leading-snug text-fg/85 transition-colors group-hover:text-cyan">
                          {post.title}
                        </span>
                        <span className="mt-1 block font-display text-[9px] tracking-wider text-muted">
                          {formatDate(post.publishedAt)}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {topTags.length > 0 && (
            <div className="panel p-4">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-fg">タグ</p>
                <Link href="/tags" className="font-display text-[10px] text-muted hover:text-cyan">
                  ALL →
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {topTags.map((tag) => (
                  <Link key={tag.id} href={`/tags/${tag.slug}`} className="chip !px-2 !py-1 !text-[11px]">
                    #{tag.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="panel relative overflow-hidden p-4">
            <div className="halftone-soft absolute inset-0 opacity-60" aria-hidden />
            <div className="relative">
              <p className="eyebrow text-cyan">COLOPHON</p>
              <p className="mt-2 font-manga text-base leading-snug text-fg">
                用 Next.js 与
                <br />
                一点执念印刷。
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                前端的工程实践、设计笔记，还有看完动画之后的碎碎念。
              </p>
              <Link href="/about" className="mt-3 inline-block font-display text-[10px] tracking-wider text-cyan hover:underline">
                关于本站 →
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
