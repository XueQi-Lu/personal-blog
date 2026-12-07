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

  return (
    <div className="space-y-24">
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative grid items-center gap-12 pt-6 lg:grid-cols-[1.15fr_0.85fr] lg:pt-14">
        <div className="relative">
          <p className="flex items-center gap-3 font-display text-[11px] tracking-[0.42em] text-cyan/70">
            <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
            NEON / LOG / {new Date().getFullYear()}
          </p>

          <h1 className="mt-5 font-jp text-[2.6rem] font-bold leading-[1.12] sm:text-6xl">
            <span className="neon-text">在霓虹与</span>
            <br />
            <span className="text-fg">代码之间</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
            {site.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/posts" className="btn-primary">
              阅读文章
              <span aria-hidden>→</span>
            </Link>
            <Link href="/about" className="btn-ghost">
              关于我
            </Link>
            <div className="ml-1 flex items-center gap-2">
              {site.githubUrl && (
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-line/30 text-muted transition-colors hover:border-cyan/50 hover:text-cyan"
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
                  className="grid h-10 w-10 place-items-center rounded-xl border border-line/30 text-muted transition-colors hover:border-pink/50 hover:text-pink"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-3">
            {[
              ["文章", stats.posts],
              ["分类", stats.categories],
              ["标签", stats.tags],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-line/20 bg-panel/30 px-4 py-3">
                <dt className="text-[11px] tracking-[0.3em] text-muted">{label}</dt>
                <dd className="mt-1 font-display text-xl text-fg">
                  {String(value).padStart(2, "0")}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Avatar / profile card */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="gradient-frame">
            <div className="relative overflow-hidden bg-bg-soft/90 p-5">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-line/25">
                <SmartImage
                  src={site.avatarUrl || "/avatar.webp"}
                  alt={`${site.siteName} avatar`}
                  priority
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                  <span className="rounded-full border border-cyan/40 bg-bg/70 px-2.5 py-1 text-[11px] tracking-[0.2em] text-cyan backdrop-blur">
                    ONLINE
                  </span>
                  <span className="font-display text-[11px] tracking-[0.3em] text-muted">
                    ID / YUKI
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-jp text-lg font-bold leading-none text-fg">
                    {site.siteName}
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.3em] text-muted">
                    {site.siteNameEn}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] tracking-[0.2em] text-muted">UPDATED</p>
                  <p className="font-display text-[11px] text-cyan/80">
                    {formatDate(posts[0]?.publishedAt ?? new Date())}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-line/20 bg-bg/50 p-3">
                <p className="font-jp text-[11px] leading-relaxed text-muted">
                  <span className="text-cyan/70">{"// "}</span>
                  {site.tagline}
                </p>
              </div>
            </div>
          </div>

          <div className="hud pointer-events-none absolute -inset-3 hidden rounded-2xl lg:block" />
          <div className="pointer-events-none absolute -left-3 top-1/3 h-16 w-px bg-gradient-to-b from-transparent via-cyan/60 to-transparent" />
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Session banner                                                   */}
      {/* ---------------------------------------------------------------- */}
      {site.heroImage && (
        <section className="relative overflow-hidden rounded-2xl border border-line/20">
          <div className="relative h-48 w-full sm:h-64">
            <SmartImage
              src={site.heroImage}
              alt=""
              sizes="100vw"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-center p-6 sm:p-9">
            <p className="font-display text-[11px] tracking-[0.4em] text-cyan/70">
              SESSION / {new Date().getFullYear()}
            </p>
            <p className="mt-2 font-jp text-lg font-bold text-fg sm:text-xl">
              今夜も、コードを書く。
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
              城市在下雨，屏幕还亮着。把今天的想法留在这里。
            </p>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Latest posts                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-jp text-[11px] tracking-[0.42em] text-cyan/60">最新記事</p>
            <h2 className="mt-2 font-jp text-2xl font-bold text-fg sm:text-3xl">最新文章</h2>
          </div>
          <Link
            href="/posts"
            className="shrink-0 text-xs tracking-wider text-muted transition-colors hover:text-cyan"
          >
            全部文章 →
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="panel py-16 text-center">
            <p className="font-jp text-lg text-muted">まだ記事がありません</p>
            <p className="mt-2 text-sm text-muted/85">运行 `npm run db:seed` 或登录后台发布第一篇文章。</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <PostCard key={post.id} post={post} priority={i < 3} className="animate-fade-up stagger" />
            ))}
            {posts.length % 3 !== 0 && (
              <Link
                href="/posts"
                className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-line/25 bg-panel/20 p-6 transition-colors hover:border-cyan/40 hover:bg-panel/35"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan/10 blur-2xl transition-opacity group-hover:opacity-90" />
                <div>
                  <p className="font-display text-[11px] tracking-[0.34em] text-cyan/60">
                    ARCHIVE
                  </p>
                  <p className="mt-3 font-jp text-xl font-bold leading-snug text-fg group-hover:text-cyan">
                    查看全部
                    <br />
                    文章归档
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-line/15 pt-4">
                  <span className="text-xs text-muted">共 {stats.posts} 篇 · 按时间浏览</span>
                  <span className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-cyan">
                    →
                  </span>
                </div>
              </Link>
            )}
          </div>
        )}
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Categories                                                       */}
      {/* ---------------------------------------------------------------- */}
      {categories.length > 0 && (
        <section>
          <div className="mb-8">
            <p className="font-jp text-[11px] tracking-[0.42em] text-pink/60">カテゴリ</p>
            <h2 className="mt-2 font-jp text-2xl font-bold text-fg sm:text-3xl">分类</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-line/20 bg-panel/35 p-5 transition-colors hover:border-cyan/40"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-cyan/10 blur-2xl transition-opacity group-hover:opacity-80" />
                <p className="font-display text-[11px] tracking-[0.3em] text-cyan/60">
                  {String(cat._count.posts).padStart(2, "0")} POSTS
                </p>
                <p className="mt-2 font-jp text-lg font-bold text-fg group-hover:text-cyan">
                  {cat.name}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-muted">
                  {cat.description || "查看这个分类下的全部文章"}
                </p>
                <span className="mt-4 inline-block text-muted transition-transform group-hover:translate-x-1 group-hover:text-cyan">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Tags                                                             */}
      {/* ---------------------------------------------------------------- */}
      {topTags.length > 0 && (
        <section className="panel relative overflow-hidden p-6 sm:p-8">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet/10 blur-3xl" />
          <p className="font-jp text-[11px] tracking-[0.42em] text-violet/60">タグ</p>
          <h2 className="mt-2 font-jp text-xl font-bold text-fg">标签云</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {topTags.map((tag) => (
              <Link key={tag.id} href={`/tags/${tag.slug}`} className="chip">
                #{tag.name}
                <span className="text-[11px] text-muted/85">{tag._count.posts}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
