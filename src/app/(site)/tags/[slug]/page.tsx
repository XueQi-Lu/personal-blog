import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Pagination } from "@/components/site/Pagination";
import { PostCard } from "@/components/site/PostCard";
import { listPublishedPosts } from "@/lib/posts";
import { prisma } from "@/lib/prisma";
import { parsePage } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ page?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const tag = await prisma.tag.findUnique({ where: { slug } });
  return {
    title: tag ? `#${tag.name}` : "标签未找到",
    alternates: { canonical: `/tags/${slug}` },
  };
}

export default async function TagDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const requestedPage = parsePage(sp.page);

  const tag = await prisma.tag.findUnique({ where: { slug } });
  if (!tag) notFound();

  const { posts, total, totalPages, page } = await listPublishedPosts({
    tag: slug,
    page: requestedPage,
  });

  return (
    <div className="pt-6">
      <header className="relative mb-10 overflow-hidden border-[3px] border-line bg-panel p-6 shadow-comic sm:p-8">
        <div className="halftone-soft absolute inset-0 opacity-60" aria-hidden />
        <span className="pointer-events-none absolute -bottom-4 right-4 font-manga text-5xl leading-none text-line/[0.07] sm:text-7xl">
          タグ
        </span>
        <div className="relative">
          <Link href="/tags" className="font-display text-[10px] tracking-[0.16em] text-muted hover:text-cyan">
            ← 全部标签
          </Link>
          <h1 className="mt-3 font-manga text-3xl text-fg sm:text-4xl">
            <span className="text-cyan">#</span>
            {tag.name}
          </h1>
          <p className="mt-4 inline-block border-2 border-line bg-cyan px-2 py-0.5 font-display text-[10px] tracking-[0.16em] text-bg-soft shadow-comic-sm">
            {String(total).padStart(2, "0")} ARTICLES
          </p>
        </div>
      </header>

      {posts.length === 0 ? (
        <div className="panel py-20 text-center">
          <p className="font-manga text-lg text-muted">このタグにはまだ記事がありません</p>
          <Link href="/posts" className="btn-ghost mt-6">
            去看全部文章
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        makeHref={(p) => (p > 1 ? `/tags/${slug}?page=${p}` : `/tags/${slug}`)}
      />
    </div>
  );
}
