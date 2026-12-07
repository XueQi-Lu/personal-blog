import type { CSSProperties } from "react";
import Link from "next/link";

import { MissionPatch } from "@/components/site/MissionPatch";
import { PostCard } from "@/components/site/PostCard";
import { SmartImage } from "@/components/site/SmartImage";
import { getCategoriesWithCounts, getLatestPosts, getStats, getTagsWithCounts } from "@/lib/posts";
import { getSite } from "@/lib/site";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/" },
};

const STARS: [number, number, number][] = [
  [120, 90, 1.6],
  [220, 160, 1],
  [340, 70, 1.3],
  [470, 180, 0.9],
  [600, 60, 1.2],
  [720, 130, 1.5],
  [960, 90, 1],
  [1040, 220, 1.4],
  [1120, 120, 0.9],
  [80, 300, 1.1],
  [260, 380, 0.8],
  [380, 300, 1.4],
  [640, 360, 0.9],
  [760, 470, 1.2],
  [980, 430, 0.8],
  [1100, 520, 1.3],
  [160, 560, 1],
  [440, 600, 1.2],
  [820, 620, 0.9],
  [1010, 640, 1.4],
  [520, 480, 0.7],
  [700, 240, 0.8],
  [1150, 330, 0.7],
];

export default async function HomePage() {
  const [site, posts, categories, tags, stats] = await Promise.all([
    getSite(),
    getLatestPosts(6),
    getCategoriesWithCounts(),
    getTagsWithCounts(),
    getStats(),
  ]);

  const topTags = tags.filter((t) => t._count.posts > 0).slice(0, 12);

  const stamp = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replaceAll("/", ".");

  const shortcut = [
    { code: "01", label: "文章", value: String(stats.posts).padStart(2, "0"), href: "/posts" },
    { code: "02", label: "分类", value: String(stats.categories).padStart(2, "0"), href: "/categories" },
    { code: "03", label: "标签", value: String(stats.tags).padStart(2, "0"), href: "/tags" },
    { code: "04", label: "关于", value: "ME", href: "/about" },
  ];

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* ---------------------------------------------------------------- */}
      {/* Star-map hero                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative -mx-4 -mt-8 overflow-hidden border-b border-line/40 bg-[#171310] sm:-mx-6">
        <div className="absolute inset-0">
          {site.heroImage && (
            <div className="absolute inset-0 opacity-[0.13]">
              <SmartImage
                src={site.heroImage}
                alt=""
                priority
                sizes="100vw"
                className="h-full w-full object-cover object-center grayscale"
              />
            </div>
          )}

          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1200 700"
            preserveAspectRatio="xMaxYMid slice"
            fill="none"
            aria-hidden
          >
            <g stroke="#f1e9d6" strokeOpacity="0.06">
              {[100, 200, 300, 400, 500, 600].map((y) => (
                <line key={`h-${y}`} x1="0" y1={y} x2="1200" y2={y} />
              ))}
              {[100, 250, 400, 550, 700, 850, 1000, 1150].map((x) => (
                <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="700" />
              ))}
            </g>

            {/* coordinate ruler */}
            <g stroke="#f1e9d6" strokeOpacity="0.25">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <line key={i} x1={80 + i * 100} y1="30" x2={80 + i * 100} y2={i % 5 === 0 ? 44 : 37} />
              ))}
              <line x1="80" y1="30" x2="1080" y2="30" strokeOpacity="0.12" />
            </g>

            {STARS.map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill="#f1e9d6" fillOpacity={0.75} />
            ))}

            {/* orbit system */}
            <g transform="translate(880 320)" stroke="#f1e9d6" strokeOpacity="0.22">
              <circle r="150" strokeDasharray="2 8" />
              <circle r="228" strokeDasharray="1 12" />
              <ellipse rx="300" ry="108" transform="rotate(-24)" strokeDasharray="4 10" />
              <path d="M-360 60 Q -170 0 -20 -6" strokeDasharray="2 7" strokeOpacity="0.5" />
            </g>

            <g transform="translate(880 320)">
              <circle r="58" stroke="#f1e9d6" strokeOpacity="0.5" />
              <path d="M0 -58 A58 58 0 0 0 0 58 Z" fill="#cf4a1f" fillOpacity="0.8" />
              <circle r="58" stroke="#f1e9d6" strokeOpacity="0.18" />
              <circle r="10" stroke="#f1e9d6" strokeOpacity="0.6" />
              <path
                d="M-78 0h-12M78 0h12M0 -78v-12M0 78v12"
                stroke="#f1e9d6"
                strokeOpacity="0.4"
              />
            </g>

            <g transform="translate(1070 180)" stroke="#f1e9d6" strokeOpacity="0.65">
              <rect x="-5" y="-5" width="10" height="10" fill="#cf4a1f" stroke="none" />
              <path d="M-13 -5h-9M13 -5h9M-5 5v9M5 5v9" />
            </g>

            <g transform="translate(640 128)" stroke="#f1e9d6" strokeOpacity="0.35">
              <circle r="9" />
              <path d="M-15 0h30M0 -15v30" />
            </g>
          </svg>

          <div className="absolute inset-0 bg-[radial-gradient(110%_90%_at_78%_8%,rgba(255,122,66,0.15),transparent_58%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171310] via-[#171310]/85 to-[#171310]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171310] via-transparent to-[#171310]/40" />
          <div className="film-grain absolute inset-0 opacity-[0.12]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 pb-10 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-14 lg:pt-20">
            <div className="min-w-0">
              <p className="eyebrow text-[#f1e9d6]/60">
                <span className="h-1.5 w-1.5 bg-[#ff7a42]" aria-hidden />
                MISSION LOG · EST. 2022 · REV C
              </p>

              <h1 className="mt-5 font-display text-[2.9rem] leading-[1.04] tracking-[-0.01em] text-[#f4ecdc] sm:text-[3.8rem] lg:text-[4.4rem]">
                在<span className="text-[#ff7a42]">星图</span>与
                <br />
                代码之间
              </h1>

              <p className="mt-6 max-w-xl font-mono text-[13px] leading-[1.9] text-[#f1e9d6]/70">
                {site.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/posts" className="btn-primary">
                  阅读文章 <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 border border-[#f1e9d6]/35 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#f1e9d6]/80 transition-colors hover:border-[#ff7a42] hover:text-[#ff7a42]"
                >
                  关于我
                </Link>
                <div className="ml-0.5 flex items-center gap-2">
                  {site.githubUrl && (
                    <a
                      href={site.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="grid h-9 w-9 place-items-center border border-[#f1e9d6]/30 text-[#f1e9d6]/70 transition-colors hover:border-[#ff7a42] hover:text-[#ff7a42]"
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
                      className="grid h-9 w-9 place-items-center border border-[#f1e9d6]/30 text-[#f1e9d6]/70 transition-colors hover:border-[#ff7a42] hover:text-[#ff7a42]"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="5" width="18" height="14" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#f1e9d6]/40">
                <span>33.9°N / 118.2°W</span>
                <span className="h-3 w-px bg-[#f1e9d6]/20" aria-hidden />
                <span className="flex items-center gap-1.5">
                  <span className="signal-pulse h-1 w-1 bg-[#ff7a42]" aria-hidden />
                  TRANSMISSION OPEN
                </span>
                <span className="h-3 w-px bg-[#f1e9d6]/20" aria-hidden />
                <span>{stamp}</span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col items-center gap-6 sm:flex-row sm:justify-center lg:justify-end">
              <div
                className="relative flex shrink-0 items-center justify-center"
                style={{ "--c-cyan": "255 122 66" } as CSSProperties}
              >
                <MissionPatch
                  id="hero-patch"
                  className="h-40 w-40 text-[#f1e9d6] drop-shadow-[0_0_26px_rgba(255,122,66,0.16)] sm:h-52 sm:w-52"
                />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#171310] px-2 font-mono text-[8px] tracking-[0.3em] text-[#ff7a42]">
                  PATCH 001
                </span>
              </div>

              <div className="w-full max-w-[216px] border border-[#f1e9d6]/20 bg-[#171310]/60 p-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#f1e9d6]/60 backdrop-blur-sm">
                <p className="flex items-center justify-between border-b border-[#f1e9d6]/15 pb-1.5 text-[#ff7a42]">
                  <span>SYS STATUS</span>
                  <span className="flex items-center gap-1">
                    <span className="signal-pulse h-1 w-1 bg-[#ff7a42]" aria-hidden />
                    ONLINE
                  </span>
                </p>
                <dl className="mt-2 space-y-1.5">
                  {[
                    ["POSTS", stats.posts],
                    ["CATS", stats.categories],
                    ["TAGS", stats.tags],
                  ].map(([label, value]) => (
                    <div key={String(label)} className="flex items-baseline justify-between">
                      <dt className="text-[#f1e9d6]/45">{label}</dt>
                      <dd className="font-mono text-[13px] text-[#f1e9d6]/85">
                        {String(value).padStart(2, "0")}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 flex items-center gap-2 border-t border-[#f1e9d6]/15 pt-2.5">
                  <span className="relative h-7 w-7 shrink-0 overflow-hidden border border-[#f1e9d6]/30">
                    <SmartImage
                      src={site.avatarUrl || "/avatar.webp"}
                      alt={`${site.siteName} avatar`}
                      sizes="28px"
                      className="h-full w-full object-cover grayscale"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[10px] tracking-[0.08em] text-[#f1e9d6]/85">
                      {site.siteName}
                    </span>
                    <span className="block truncate text-[8px] tracking-[0.18em] text-[#f1e9d6]/40">
                      {site.siteNameEn}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px border-t border-[#f1e9d6]/15 bg-[#f1e9d6]/15 sm:grid-cols-4">
            {shortcut.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="group flex items-center justify-between gap-2 bg-[#171310] px-4 py-3 transition-colors hover:bg-[#1f1a14]"
              >
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f1e9d6]/55">
                  <span className="text-[#ff7a42]">{item.code}</span>
                  {item.label}
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-display text-lg leading-none text-[#f1e9d6]">
                    {item.value}
                  </span>
                  <span className="font-mono text-[10px] text-[#f1e9d6]/30 transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Magazine grid                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="grid gap-6 lg:grid-cols-[208px_minmax(0,1fr)_236px] lg:gap-7">
        {/* Left rail ---------------------------------------------------- */}
        <aside className="order-3 space-y-5 lg:order-1">
          <div className="panel p-4">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-cyan">DATA / 記録</p>
              <span className="font-mono text-[8px] tracking-[0.2em] text-muted/50">01—03</span>
            </div>
            <dl className="mt-3 divide-y divide-line/10">
              {[
                ["文章", stats.posts],
                ["分类", stats.categories],
                ["标签", stats.tags],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-2 py-2 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{label}</dt>
                  <dd className="font-display text-xl leading-none text-fg">
                    {String(value).padStart(2, "0")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {categories.length > 0 && (
            <div className="panel p-4">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-fg">TOPICS / 分类</p>
                <Link href="/categories" className="font-mono text-[9px] tracking-[0.14em] text-muted hover:text-cyan">
                  ALL ↗
                </Link>
              </div>
              <ul className="mt-3 space-y-1">
                {categories.slice(0, 6).map((cat, i) => (
                  <li key={cat.id}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="group flex items-center justify-between gap-2 border-b border-line/10 py-1.5 text-[12px] text-fg/85 transition-colors last:border-0 hover:text-cyan"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="font-mono text-[8px] text-muted/50">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate">{cat.name}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[9px] text-muted">
                        {String(cat._count.posts).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="panel p-4">
            <p className="eyebrow text-fg">EXTERNAL / 链</p>
            <div className="mt-3 space-y-2">
              {site.githubUrl && (
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 border border-line/30 bg-bg-soft/60 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-cyan hover:text-cyan"
                >
                  GITHUB <span aria-hidden>↗</span>
                </a>
              )}
              {site.email && (
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center justify-between gap-2 border border-line/30 bg-bg-soft/60 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-cyan hover:text-cyan"
                >
                  EMAIL <span aria-hidden>→</span>
                </a>
              )}
              <Link
                href="/about"
                className="flex items-center justify-between gap-2 border border-line/30 bg-bg-soft/60 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-cyan hover:text-cyan"
              >
                关于本站 <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="panel relative overflow-hidden bg-fg p-4 text-bg">
            <div className="film-grain absolute inset-0 opacity-[0.18]" aria-hidden />
            <div className="relative">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-bg/55">
                READER NOTE
              </p>
              <p className="mt-2 font-display text-base leading-snug text-bg">
                偶尔写代码，
                <br />
                偶尔看番。
              </p>
              <p className="mt-3 font-mono text-[8px] tracking-[0.24em] text-cyan">
                —— 1998 / 2026
              </p>
            </div>
          </div>
        </aside>

        {/* Main column --------------------------------------------------- */}
        <div className="order-1 min-w-0 space-y-7 lg:order-2">
          <div className="flex items-end justify-between gap-4 border-b border-line/30 pb-3">
            <div className="flex items-end gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center border border-line/40 bg-fg font-mono text-[10px] text-bg">
                02
              </span>
              <div>
                <p className="eyebrow text-cyan">TRANSMISSIONS / 最新</p>
                <h2 className="mt-1 font-display text-2xl text-fg sm:text-[1.9rem]">最新文章</h2>
              </div>
            </div>
            <Link
              href="/posts"
              className="shrink-0 border border-line/40 bg-panel px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-cyan hover:text-cyan"
            >
              ARCHIVE ↗
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="panel py-16 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">NO SIGNAL</p>
              <p className="mt-3 font-display text-lg text-muted">还没有文章</p>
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
            className="group flex items-center justify-between gap-4 border border-line/40 bg-panel px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-cyan/70 hover:shadow-print"
          >
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-cyan">ARCHIVE / 档案</p>
              <p className="mt-1 font-display text-lg text-fg">查看全部文章归档</p>
              <p className="mt-0.5 font-mono text-[10px] text-muted">
                共 {stats.posts} 篇 · 按时间浏览
              </p>
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center border border-line/40 bg-fg font-mono text-sm text-bg transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* Right rail ---------------------------------------------------- */}
        <aside className="order-2 space-y-5 lg:order-3">
          {posts.length > 0 && (
            <div className="panel p-4">
              <p className="eyebrow text-cyan">MANIFEST / 目次</p>
              <ol className="mt-3 space-y-3">
                {posts.slice(0, 5).map((post, i) => (
                  <li key={post.id}>
                    <Link href={`/posts/${post.slug}`} className="group flex gap-2.5">
                      <span className="font-mono text-[11px] leading-5 text-cyan/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="line-clamp-2 block text-[12.5px] leading-snug text-fg/85 transition-colors group-hover:text-cyan">
                          {post.title}
                        </span>
                        <span className="mt-1 block font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted">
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
                <p className="eyebrow text-fg">KEYWORDS / 标签</p>
                <Link href="/tags" className="font-mono text-[9px] tracking-[0.14em] text-muted hover:text-cyan">
                  ALL ↗
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {topTags.map((tag) => (
                  <Link key={tag.id} href={`/tags/${tag.slug}`} className="chip !px-2 !py-1 !text-[10px]">
                    #{tag.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="panel relative overflow-hidden p-4">
            <div className="tech-grid-fine absolute inset-0 opacity-60" aria-hidden />
            <div className="relative">
              <p className="eyebrow text-cyan">COLOPHON</p>
              <p className="mt-2 font-display text-base leading-snug text-fg">
                用 Next.js 与
                <br />
                一点执念发送。
              </p>
              <p className="mt-2 font-mono text-[10px] leading-relaxed text-muted">
                前端的工程实践、设计笔记，还有看完动画之后的碎碎念。
              </p>
              <Link href="/about" className="mt-3 inline-block font-mono text-[9px] uppercase tracking-[0.16em] text-cyan hover:underline">
                关于本站 →
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
