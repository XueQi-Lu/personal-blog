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
  const logId = post.id.slice(-4).toUpperCase();

  return (
    <article className="relative mx-auto max-w-3xl pt-4">
      <nav className="mb-8 flex flex-wrap items-center gap-2 border-b border-line/20 pb-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
        <Link href="/" className="transition-colors hover:text-cyan">
          HOME
        </Link>
        <span className="text-muted/40">/</span>
        <Link href="/posts" className="transition-colors hover:text-cyan">
          LOG
        </Link>
        <span className="text-muted/40">/</span>
        <span className="truncate text-fg/60">{post.title}</span>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          {post.category && (
            <Link
              href={`/categories/${post.category.slug}`}
              className="border border-cyan/55 bg-cyan/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-cyan transition-colors hover:bg-cyan hover:text-bg-soft"
            >
              {post.category.name}
            </Link>
          )}
          <span className="border border-line/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            LOG / {logId}
          </span>
          <span className="stamp">TRANSMISSION</span>
        </div>

        <h1 className="mt-5 font-display text-[2rem] leading-[1.16] tracking-[-0.005em] text-fg sm:text-[2.8rem]">
          {post.title}
        </h1>

        <div className="mt-6 grid grid-cols-2 gap-px border-y border-line/20 bg-line/15 sm:grid-cols-4">
          {[
            ["DATE", formatDate(post.publishedAt)],
            ["READ", `${post.readingTime} MIN`],
            ["SEQ", logId],
            ["STATUS", "PUBLISHED"],
          ].map(([key, value]) => (
            <div key={key} className="bg-bg px-3 py-2">
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted/60">{key}</p>
              <p className="mt-1 truncate font-mono text-[11px] text-fg/90">{value}</p>
            </div>
          ))}
        </div>
      </header>

      {post.coverImage && (
        <div className="film-frame relative mt-8 aspect-[16/9] max-h-[440px] overflow-hidden border border-line/40 shadow-print">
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
        <span
          className="pointer-events-none absolute -left-8 top-2 hidden font-mono text-[8px] tracking-[0.3em] text-cyan/40 [writing-mode:vertical-rl] xl:block"
          aria-hidden
        >
          TRANSMISSION / LOG
        </span>
        <Markdown content={post.content} />
      </div>

      {post.tags.length > 0 && (
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-line/25 pt-6">
          <span className="mr-1 border border-line/50 bg-fg px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-bg">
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
            className="group border border-line/40 bg-panel p-4 shadow-print-sm transition-all hover:-translate-y-0.5 hover:border-cyan/70 hover:shadow-print"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan">← PREV / 上一篇</p>
            <p className="mt-1.5 line-clamp-1 text-sm text-fg/85 group-hover:text-cyan">{prev.title}</p>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/posts/${next.slug}`}
            className="group border border-line/40 bg-panel p-4 text-right shadow-print-sm transition-all hover:-translate-y-0.5 hover:border-cyan/70 hover:shadow-print"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan">NEXT / 下一篇 →</p>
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
