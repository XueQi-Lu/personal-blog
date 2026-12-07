import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Markdown } from "@/components/markdown/Markdown";
import { SmartImage } from "@/components/site/SmartImage";
import { getAdjacentPosts, getPostBySlug } from "@/lib/posts";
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

  const { prev, next } = await getAdjacentPosts(post);

  return (
    <article className="relative mx-auto max-w-3xl pt-6">
      <nav className="mb-8 flex items-center gap-2 border-b-2 border-line/15 pb-3 font-display text-[10px] tracking-[0.14em] text-muted">
        <Link href="/" className="transition-colors hover:text-cyan">
          首页
        </Link>
        <span className="text-muted/40">/</span>
        <Link href="/posts" className="transition-colors hover:text-cyan">
          文章
        </Link>
        <span className="text-muted/40">/</span>
        <span className="truncate text-fg/60">{post.title}</span>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          {post.category && (
            <Link
              href={`/categories/${post.category.slug}`}
              className="-rotate-1 border-2 border-line bg-cyan px-2 py-0.5 font-display text-[10px] tracking-wider text-bg-soft shadow-comic-sm"
            >
              {post.category.name}
            </Link>
          )}
          <span className="border-2 border-line/30 px-2 py-0.5 font-display text-[10px] tracking-[0.2em] text-muted">
            ARTICLE / {post.id.slice(-4).toUpperCase()}
          </span>
        </div>

        <h1 className="mt-4 font-manga text-[2rem] leading-[1.18] text-fg sm:text-[2.85rem]">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y-2 border-line/15 py-2.5 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M8 3v4M16 3v4M3 11h18" />
            </svg>
            <time dateTime={post.publishedAt?.toISOString()}>{formatDate(post.publishedAt)}</time>
          </span>
          <span className="flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            约 {post.readingTime} 分钟
          </span>
          <span className="font-display tracking-[0.2em] text-cyan">NO. {post.id.slice(-4).toUpperCase()}</span>
        </div>
      </header>

      {post.coverImage && (
        <div className="manga-image relative mt-8 aspect-[16/9] max-h-[440px] overflow-hidden border-[3px] border-line shadow-comic">
          <SmartImage
            src={post.coverImage}
            alt={post.title}
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="relative mt-10">
        <span className="pointer-events-none absolute -left-10 top-2 hidden font-manga text-[11px] tracking-[0.4em] text-cyan/30 xl:block vertical-jp">
          本文
        </span>
        <Markdown content={post.content} />
      </div>

      {post.tags.length > 0 && (
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t-[3px] border-line pt-6">
          <span className="mr-1 border-2 border-line bg-fg px-2 py-0.5 font-display text-[10px] tracking-[0.16em] text-bg">
            TAGS
          </span>
          {post.tags.map(({ tag }) => (
            <Link key={tag.id} href={`/tags/${tag.slug}`} className="chip">
              #{tag.name}
            </Link>
          ))}
        </div>
      )}

      <nav className="mt-12 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/posts/${prev.slug}`}
            className="group border-[3px] border-line bg-panel p-4 shadow-comic-sm transition-all hover:-translate-y-0.5 hover:shadow-comic"
          >
            <p className="font-display text-[10px] tracking-[0.2em] text-cyan">← 上一篇</p>
            <p className="mt-1.5 line-clamp-1 text-sm text-fg/85 group-hover:text-cyan">{prev.title}</p>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/posts/${next.slug}`}
            className="group border-[3px] border-line bg-panel p-4 text-right shadow-comic-sm transition-all hover:-translate-y-0.5 hover:shadow-comic"
          >
            <p className="font-display text-[10px] tracking-[0.2em] text-cyan">下一篇 →</p>
            <p className="mt-1.5 line-clamp-1 text-sm text-fg/85 group-hover:text-cyan">{next.title}</p>
          </Link>
        ) : (
          <div />
        )}
      </nav>

      <div className="mt-10 text-center">
        <Link href="/posts" className="btn-ghost">
          ← 返回文章列表
        </Link>
      </div>
    </article>
  );
}
