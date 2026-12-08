import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Markdown } from "@/components/markdown/Markdown";
import {
  ArrowLeftDoodle,
  ArrowRightDoodle,
  BookmarkDoodle,
  Heart,
  PinDoodle,
  Sakura,
  Sparkle,
  SpeechBubble,
  Star,
  WaveRule,
} from "@/components/site/Doodles";
import { ReadingProgress } from "@/components/site/ReadingProgress";
import { SmartImage } from "@/components/site/SmartImage";
import { getAdjacentPosts, getLatestPosts, getPostBySlug } from "@/lib/posts";
import { getSite } from "@/lib/site";
import { excerptFrom, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

/** Open Graph previews must be a raster format crawlers reliably support. */
function ogImageFor(coverImage: string | null) {
  if (coverImage && /\.(png|jpe?g)$/i.test(coverImage)) return coverImage;
  return "/og-default.jpg";
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(decodeURIComponent(slug));
  if (!post) return { title: "文章未找到" };
  const description = post.excerpt ?? excerptFrom(post.content);
  return {
    title: post.title,
    description,
    alternates: { canonical: `/posts/${post.slug}` },
    openGraph: {
      title: post.title,
      description,
      images: [ogImageFor(post.coverImage)],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [ogImageFor(post.coverImage)],
    },
  };
}

export default async function PostDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await getPostBySlug(decodeURIComponent(slug));
  if (!post) notFound();

  const [{ prev, next }, site, latest] = await Promise.all([
    getAdjacentPosts(post),
    getSite(),
    getLatestPosts(6),
  ]);
  const popular = latest.filter((p) => p.id !== post.id).slice(0, 4);
  const no = String(post.id.replace(/[^0-9]/g, "").slice(-2) || "01");

  return (
    <div className="pt-4">
      <ReadingProgress />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-10">
        {/* ------------------------------------------------------------ */}
        {/* 正文                                                          */}
        {/* ------------------------------------------------------------ */}
        <article className="relative min-w-0">
          <nav className="mb-7 flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <Link href="/" className="transition-colors hover:text-accent">
              首页
            </Link>
            <span className="text-muted/40">/</span>
            <Link href="/posts" className="transition-colors hover:text-accent">
              文章
            </Link>
            <span className="text-muted/40">/</span>
            <span className="truncate text-fg/70">{post.title}</span>
          </nav>

          {post.coverImage && (
            <div className="photo relative mb-8 -rotate-[0.5deg] p-2">
              <span
                aria-hidden
                className="tape absolute -left-4 -top-2.5 h-5 w-[72px] rotate-[-12deg]"
              />
              <span
                aria-hidden
                className="tape tape-blue absolute -right-3 -bottom-2.5 h-5 w-[64px] rotate-[8deg]"
              />
              <div className="relative aspect-[16/9] max-h-[420px] overflow-hidden rounded-[3px]">
                <SmartImage
                  src={post.coverImage}
                  alt={post.title}
                  priority
                  sizes="(min-width: 1024px) 760px, 100vw"
                  className="photo-img h-full w-full object-cover"
                />
              </div>
              <span className="stamp-outline absolute -bottom-3 -right-3 hidden rotate-[6deg] px-2 py-0.5 text-[13px] sm:block">
                NO.{no}
              </span>
            </div>
          )}

          <div className="card relative px-5 py-7 sm:px-9 sm:py-10">
            <span
              aria-hidden
              className="tape absolute -left-4 -top-2.5 h-5 w-[72px] rotate-[-12deg]"
            />
            <span
              aria-hidden
              className="paper-grid-fine pointer-events-none absolute inset-0 rounded-[inherit] opacity-60"
            />

            <header className="relative">
              <div className="flex flex-wrap items-center gap-2.5">
                {post.category && (
                  <Link
                    href={`/categories/${post.category.slug}`}
                    className="pill"
                  >
                    {post.category.name}
                  </Link>
                )}
                <span className="hand text-[17px] text-muted">第 {no} 篇</span>
              </div>

              <h1 className="mt-4 font-brush text-[2.1rem] leading-[1.2] text-fg sm:text-[2.9rem]">
                {post.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-dashed border-line/25 py-3 text-[13px] text-muted">
                <span className="flex items-center gap-2">
                  <span className="relative block h-7 w-7 overflow-hidden rounded-full border-2 border-white shadow-sm dark:border-panel">
                    <SmartImage
                      src={site.avatarUrl || "/avatar.webp"}
                      alt={site.siteName}
                      sizes="28px"
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="font-brush text-[15px] text-fg">{site.siteName}</span>
                </span>
                <time dateTime={post.publishedAt?.toISOString()} className="flex items-center gap-1.5">
                  <PinDoodle className="h-3.5 w-3.5 text-azure" />
                  {formatDate(post.publishedAt)}
                </time>
                <span>阅读约 {post.readingTime} 分钟</span>
              </div>

              {post.excerpt && (
                <p className="mt-5 text-[14px] leading-[1.95] text-muted">{post.excerpt}</p>
              )}
            </header>

            <div className="relative mt-8">
              <Markdown content={post.content} />
            </div>

            {post.tags.length > 0 && (
              <div className="relative mt-11 flex flex-wrap items-center gap-2">
                <span className="hand mr-1 text-[17px] text-muted">贴在这里：</span>
                {post.tags.map(({ tag }) => (
                  <Link key={tag.id} href={`/tags/${tag.slug}`} className="pill">
                    #{tag.name}
                  </Link>
                ))}
              </div>
            )}

            {/* 落款：手绘「完」+ 猫耳小人贴纸 */}
            <div className="relative mt-10 flex flex-col items-center gap-5 border-t border-dashed border-line/20 pt-7 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <WaveRule className="hidden h-2.5 w-28 text-azure/45 sm:block" />
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-px w-7 bg-line/25" />
                <Sakura className="h-4 w-4 text-accent/70" />
                <span className="hand text-[19px] text-muted">完</span>
                <Sakura className="h-4 w-4 rotate-[24deg] text-accent/70" />
                <span aria-hidden className="h-px w-7 bg-line/25" />
              </div>
              <div className="pointer-events-none relative w-[84px] rotate-[4deg] sm:w-[92px] sm:justify-self-end">
                <span
                  aria-hidden
                  className="screentone absolute -left-4 top-7 h-14 w-14 rounded-full opacity-60"
                />
                <span className="sticker relative block w-full">
                  <span className="relative block aspect-[384/500] w-full">
                    <SmartImage
                      src="/doodles/chibi-neko.webp"
                      alt=""
                      sizes="96px"
                      className="h-full w-full object-contain"
                    />
                  </span>
                </span>
              </div>
            </div>
          </div>

          <nav className="mt-10 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/posts/${prev.slug}`}
                className="card group flex items-start gap-3 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <ArrowLeftDoodle className="mt-1 h-4 w-6 shrink-0 text-accent" />
                <span className="min-w-0">
                  <span className="hand block text-[16px] text-muted">上一篇</span>
                  <span className="mt-0.5 line-clamp-2 block text-[14px] leading-snug text-fg/90 group-hover:text-accent">
                    {prev.title}
                  </span>
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {next ? (
              <Link
                href={`/posts/${next.slug}`}
                className="card group flex items-start justify-end gap-3 p-4 text-right transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="min-w-0">
                  <span className="hand block text-[16px] text-muted">下一篇</span>
                  <span className="mt-0.5 line-clamp-2 block text-[14px] leading-snug text-fg/90 group-hover:text-accent">
                    {next.title}
                  </span>
                </span>
                <ArrowRightDoodle className="mt-1 h-4 w-6 shrink-0 text-accent" />
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
          </nav>

          <div className="mt-10 text-center">
            <Link href="/posts" className="btn-ghost">
              ← 返回文章列表
            </Link>
          </div>
        </article>

        {/* ------------------------------------------------------------ */}
        {/* 侧栏                                                        */}
        {/* ------------------------------------------------------------ */}
        <aside className="min-w-0 space-y-6 lg:sticky lg:top-[122px] lg:self-start">
          <div className="card relative p-5">
            <span
              aria-hidden
              className="tape tape-cream absolute -left-4 -top-2.5 h-5 w-[64px] rotate-[-13deg]"
            />
            <div className="flex items-center gap-3">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-[3px] border-white shadow-sm dark:border-panel">
                <SmartImage
                  src={site.avatarUrl || "/avatar.webp"}
                  alt={site.siteName}
                  sizes="56px"
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="min-w-0">
                <p className="font-brush text-[1.25rem] leading-tight text-fg">{site.siteName}</p>
                <p className="mt-0.5 truncate text-[12.5px] text-muted">
                  生活记录者 · 喜欢代码、摄影与猫
                </p>
              </div>
            </div>
            <p className="mt-3.5 text-[13px] leading-[1.95] text-muted">
              在这里记录日常里的小美好，希望在平凡的日子里，一起找到闪闪发光的温柔。
            </p>
            <div className="mt-4 flex items-center gap-2">
              {site.email && (
                <a href={`mailto:${site.email}`} className="btn-primary !py-2 text-[13px]">
                  <Heart className="h-3.5 w-3.5" />
                  关注我
                </a>
              )}
              <Link href="/about" className="btn-ghost !py-2 text-[13px]">
                关于我
              </Link>
            </div>
            <SpeechBubble className="pointer-events-none absolute -right-2 -top-3 h-9 w-11 rotate-[8deg] text-accent/25" />
          </div>

          {popular.length > 0 && (
            <div className="card p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-1.5 font-brush text-[1.2rem] text-fg">
                  热门文章
                  <Star className="h-3.5 w-3.5 text-accent" />
                </h2>
                <Sparkle className="h-4 w-4 text-azure" />
              </div>
              <ul className="mt-3.5 space-y-3.5">
                {popular.map((p) => (
                  <li key={p.id}>
                    <Link href={`/posts/${p.slug}`} className="group flex items-center gap-3">
                      <span className="relative block h-12 w-16 shrink-0 overflow-hidden rounded-[3px] border-[3px] border-white bg-line/[0.06] shadow-sm dark:border-panel">
                        {p.coverImage ? (
                          <SmartImage
                            src={p.coverImage}
                            alt={p.title}
                            sizes="64px"
                            className="photo-img h-full w-full object-cover"
                          />
                        ) : (
                          <span className="paper-grid-fine grid h-full w-full place-items-center">
                            <BookmarkDoodle className="h-3.5 w-3.5 text-azure" />
                          </span>
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="line-clamp-2 block text-[13px] leading-snug text-fg/90 transition-colors group-hover:text-accent">
                          {p.title}
                        </span>
                        <span className="mt-1 block font-mono text-[11px] text-muted">
                          {formatDate(p.publishedAt)}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/posts"
                className="mt-4 inline-flex items-center gap-1.5 font-brush text-[14.5px] text-accent hover:underline"
              >
                查看更多 <span aria-hidden>→</span>
              </Link>
            </div>
          )}

          <div className="note relative -rotate-[0.8deg] p-5">
            <p className="font-brush text-[1.1rem] text-fg">慢慢来，会很快。</p>
            <p className="mt-2 text-[12.5px] leading-[1.9] text-fg/70">
              如果这篇文章帮到了你，欢迎常回来看看。
            </p>
            <span
              aria-hidden
              className="tape absolute -right-3 -top-2 h-4 w-[54px] rotate-[12deg] opacity-80"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
