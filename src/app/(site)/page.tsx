import Link from "next/link";

import {
  BrushUnderline,
  CatSilhouette,
  GithubDoodle,
  Heart,
  MailDoodle,
  Paperclip,
  Sakura,
  Sparkle,
  SpeechBubble,
  Star,
} from "@/components/site/Doodles";
import { PostCard } from "@/components/site/PostCard";
import { SmartImage } from "@/components/site/SmartImage";
import {
  getCategoriesWithCounts,
  getLatestPosts,
  getStats,
  getTagsWithCounts,
} from "@/lib/posts";
import { getSite } from "@/lib/site";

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

  const topTags = tags.filter((t) => t._count.posts > 0).slice(0, 10);

  const today = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replaceAll("/", ".");

  const no = String(Math.max(stats.posts, 1)).padStart(2, "0");

  return (
    <div className="space-y-14 pb-4 sm:space-y-16">
      {/* ---------------------------------------------------------------- */}
      {/* Cover：毛笔大标题 + 相纸拼贴                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
          {/* 左：标题区 */}
          <div className="relative min-w-0">
            <p className="eyebrow text-muted">
              <Star className="h-3.5 w-3.5 text-accent" />
              daily notes · {site.siteNameEn || "life & code"}
            </p>

            <h1 className="mt-4 font-brush text-[3.1rem] leading-[1.02] tracking-[0.01em] text-fg sm:text-[4.1rem]">
              日常
              <br />
              观察笔记
            </h1>

            <div className="relative mt-6 inline-block max-w-md -rotate-[0.7deg]">
              <p
                className="bg-accent px-3.5 py-2.5 font-brush text-[1.05rem] leading-[1.85] text-[#fdf6ea] sm:text-[1.15rem]"
                style={{
                  clipPath:
                    "polygon(0.6% 6%, 99.2% 0%, 100% 92%, 1.4% 100%)",
                }}
              >
                {site.tagline}
              </p>
              <BrushUnderline className="absolute -bottom-2.5 left-2 h-2.5 w-[88%] text-accent/60" />
            </div>

            <p className="mt-6 max-w-md text-[14.5px] leading-[2] text-muted">
              {site.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/posts" className="btn-primary">
                <PenIcon />
                开始阅读
              </Link>
              <Link href="/about" className="btn-ghost">
                关于我
              </Link>
              <span className="flex items-center gap-2">
                {site.githubUrl && (
                  <a
                    href={site.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line/25 bg-panel text-fg/70 transition-colors hover:border-azure hover:text-azure"
                  >
                    <GithubDoodle className="h-[18px] w-[18px]" />
                  </a>
                )}
                {site.email && (
                  <a
                    href={`mailto:${site.email}`}
                    aria-label="Email"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line/25 bg-panel text-fg/70 transition-colors hover:border-azure hover:text-azure"
                  >
                    <MailDoodle className="h-[18px] w-[18px]" />
                  </a>
                )}
              </span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <span className="stamp inline-flex -rotate-[2deg] items-center gap-1.5 px-3.5 py-1 text-[15px]">
                <Heart className="h-3.5 w-3.5" />
                NO.{no}
              </span>
              <span className="hand text-[17px] text-muted">{today}</span>
            </div>

            {/* 二次元贴纸：原创水彩小人 + 漫画网点 */}
            <div className="pointer-events-none absolute right-0 top-1 hidden w-[118px] rotate-[4deg] lg:block">
              <span
                aria-hidden
                className="screentone absolute -right-4 top-3 h-[86px] w-[86px] rounded-full opacity-70"
              />
              <span className="sticker relative block w-full">
                <span className="relative block aspect-[336/500] w-full">
                  <SmartImage
                    src="/doodles/chibi-wave.webp"
                    alt=""
                    sizes="118px"
                    className="h-full w-full object-contain"
                  />
                </span>
              </span>
              <span
                aria-hidden
                className="tape absolute -left-6 top-6 h-4 w-[44px] rotate-[-16deg] opacity-70"
              />
            </div>
          </div>

          {/* 右：主图拼贴 */}
          <div className="relative min-w-0">
            <div className="photo relative mx-auto max-w-[560px] -rotate-[0.8deg] p-2.5">
              <span
                aria-hidden
                className="tape tape-cream absolute -left-4 -top-3 h-6 w-[86px] rotate-[-13deg]"
              />
              <span
                aria-hidden
                className="tape absolute -right-3 -top-3 h-6 w-[74px] rotate-[11deg]"
              />
              <span
                aria-hidden
                className="tape tape-blue absolute -bottom-3 -left-3 h-6 w-[70px] rotate-[9deg]"
              />
              <span
                aria-hidden
                className="tape absolute -bottom-2 right-6 h-5 w-[52px] rotate-[-6deg] opacity-70"
              />

              <div className="relative overflow-hidden rounded-[3px]">
                <div className="aspect-[4/3] w-full">
                  <SmartImage
                    src={site.heroImage || "/hero.webp"}
                    alt={`${site.siteName} 的日常一角`}
                    priority
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="photo-img h-full w-full object-cover"
                  />
                </div>
                <span className="absolute left-3 top-3 rounded-[4px_10px_4px_10px] border border-line/20 bg-bg-soft/92 px-2.5 py-1 font-brush text-[13.5px] tracking-wide text-fg">
                  今日 · 街角
                </span>
              </div>
            </div>

            {/* 对话框贴纸 */}
            <div className="absolute -right-1 top-[8%] hidden rotate-[6deg] sm:block">
              <SpeechBubble className="h-14 w-16 text-line/70" />
              <span className="absolute inset-0 grid place-items-center pb-2 font-brush text-[17px] text-fg">
                嗨！
              </span>
            </div>

            {/* 猫咪剪影贴纸 */}
            <div className="pointer-events-none absolute -bottom-6 right-2 hidden rotate-[-4deg] sm:block">
              <CatSilhouette className="h-14 w-14 text-line/80 drop-shadow-[0_6px_10px_rgba(0,0,0,0.12)]" />
            </div>

            <Sparkle className="absolute -left-4 bottom-[16%] h-5 w-5 text-accent/70" />
            <Star filled={false} className="absolute -right-2 bottom-[28%] h-5 w-5 text-azure" />

            {/* 便签：小统计 */}
            <div className="note mx-auto mt-6 max-w-[300px] -rotate-[1.2deg] p-4 sm:mt-8">
              <div className="flex items-center justify-between">
                <p className="font-brush text-[15px] text-fg">今天记了几笔</p>
                <Paperclip className="h-4 w-4 text-azure" />
              </div>
              <dl className="mt-2.5 space-y-1.5 text-[12.5px]">
                {[
                  ["文章", stats.posts],
                  ["分类", stats.categories],
                  ["标签", stats.tags],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-3 border-b border-dashed border-line/15 pb-1 last:border-0 last:pb-0"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="hand text-[19px] leading-none font-bold text-accent">
                      {String(value).padStart(2, "0")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* 三栏卡片                                                         */}
      {/* ---------------------------------------------------------------- */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow text-muted">
              <Sparkle className="h-3.5 w-3.5 text-accent" />
              recent · 最新观察
            </p>
            <h2 className="mt-1.5 font-brush text-[2rem] leading-none text-fg sm:text-[2.3rem]">
              最近的碎片
              <Star className="ml-2 inline h-4 w-4 -translate-y-1 text-accent" />
            </h2>
          </div>
          <Link href="/posts" className="pill pill-ink shrink-0">
            全部归档 ↗
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="card mt-6 px-6 py-16 text-center">
            <p className="hand text-[20px] text-accent">这里还空着</p>
            <p className="mt-2 text-sm text-muted">
              运行 `npm run db:seed`，或登录后台写下第一篇观察笔记。
            </p>
            <Link href="/posts" className="btn-ghost mt-5 inline-flex">
              去逛逛
            </Link>
          </div>
        ) : (
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {posts.map((post, i) => (
              <PostCard key={post.id} post={post} priority={i < 3} className="panel-pop" />
            ))}
          </div>
        )}
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* 目次 / 标签 / 小结                                               */}
      {/* ---------------------------------------------------------------- */}
      <section className="grid gap-6 md:grid-cols-3">
        {categories.length > 0 && (
          <div className="card relative p-5">
            <span
              aria-hidden
              className="tape tape-blue absolute -right-3 -top-2 h-5 w-[62px] rotate-[10deg] opacity-80"
            />
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-brush text-[1.35rem] text-fg">目次</h2>
              <Link
                href="/categories"
                className="hand text-[16px] text-muted transition-colors hover:text-accent"
              >
                all ↗
              </Link>
            </div>
            <ul className="mt-3.5 space-y-1">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="group flex items-baseline justify-between gap-3 border-b border-dashed border-line/15 py-2 text-[14px] text-fg/85 transition-colors last:border-0 hover:text-accent"
                  >
                    <span className="truncate">{cat.name}</span>
                    <span className="hand shrink-0 text-[16px] text-muted group-hover:text-accent">
                      {String(cat._count.posts).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {topTags.length > 0 && (
          <div className="card relative p-5">
            <span
              aria-hidden
              className="tape absolute -left-3 -top-2 h-5 w-[62px] rotate-[-11deg] opacity-85"
            />
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-brush text-[1.35rem] text-fg">贴纸标签</h2>
              <Link
                href="/tags"
                className="hand text-[16px] text-muted transition-colors hover:text-accent"
              >
                all ↗
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {topTags.map((tag, i) => (
                <Link
                  key={tag.id}
                  href={`/tags/${tag.slug}`}
                  className={`pill ${i % 3 === 1 ? "pill-ink" : ""} ${
                    i % 5 === 0 ? "-rotate-[1.5deg]" : i % 5 === 2 ? "rotate-[1.5deg]" : ""
                  }`}
                >
                  #{tag.name}
                  <span className="hand ml-1 text-[15px] opacity-70">
                    {tag._count.posts}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="card relative overflow-hidden p-5">
          <div className="paper-grid-fine absolute inset-0 opacity-70" aria-hidden />
          <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-brush text-[1.35rem] text-fg">今日小结</h2>
              <Heart className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-3.5 font-brush text-[1.5rem] leading-[1.7] text-fg">
              慢慢来
              <br />
              会很快。
            </p>
            <p className="mt-3 text-[13px] leading-[1.95] text-muted">
              这个本子用来存放前端工程、独立开发、动画看完之后的碎碎念，还有一些和代码无关的光线。
            </p>
            <Link
              href="/about"
              className="mt-4 inline-flex items-center gap-1.5 font-brush text-[15px] text-accent hover:underline"
            >
              关于这个本子
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* 归档条                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section>
        <Link
          href="/posts"
          className="group card relative flex flex-wrap items-center justify-between gap-4 px-5 py-5 transition-all hover:-translate-y-0.5 hover:shadow-lift sm:px-6"
        >
          <span
            aria-hidden
            className="tape tape-cream absolute -left-4 top-4 hidden h-5 w-[64px] rotate-[-14deg] sm:block"
          />
          <span className="min-w-0">
            <span className="eyebrow text-muted">archive · 全部笔记</span>
            <span className="mt-1 block font-brush text-[1.5rem] leading-tight text-fg group-hover:text-accent">
              共 {stats.posts} 篇，按时间慢慢翻
            </span>
          </span>
          <span className="stamp shrink-0 rotate-[2deg] text-[15px]">NO.{no}</span>
        </Link>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* 收尾：手绘落款                                                   */}
      {/* ---------------------------------------------------------------- */}
      <div className="flex items-center justify-center gap-3 text-muted">
        <Sakura className="h-4 w-4 text-accent/70" />
        <span className="hand text-[17px]">今天也写到这里</span>
        <Sakura className="h-4 w-4 rotate-[24deg] text-accent/70" />
      </div>
    </div>
  );
}

function PenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 20l3.4-1.1L19 7.3 16.7 5 5.1 16.6Z" />
      <path d="M14.5 6.5 18 10" />
    </svg>
  );
}
