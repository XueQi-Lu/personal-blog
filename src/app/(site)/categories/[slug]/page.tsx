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
  const category = await prisma.category.findUnique({ where: { slug } });
  return {
    title: category ? `${category.name} · 分类` : "分类未找到",
    alternates: { canonical: `/categories/${slug}` },
  };
}

export default async function CategoryDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const requestedPage = parsePage(sp.page);

  const category = await prisma.category.findUnique({
    where: { slug },
    include: { _count: { select: { posts: true } } },
  });
  if (!category) notFound();

  const { posts, total, totalPages, page } = await listPublishedPosts({
    category: slug,
    page: requestedPage,
  });

  return (
    <div className="pt-6">
      <header className="relative mb-10 overflow-hidden rounded-2xl border border-line/20 bg-panel/30 p-6 sm:p-8">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan/10 blur-3xl" />
        <span className="pointer-events-none absolute bottom-2 right-5 font-jp text-4xl font-bold text-fg/[0.04] sm:text-6xl">
          カテゴリ
        </span>
        <Link href="/categories" className="text-[11px] tracking-wider text-muted hover:text-cyan">
          ← 全部分类
        </Link>
        <h1 className="mt-3 font-jp text-3xl font-bold text-fg sm:text-4xl">{category.name}</h1>
        {category.description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{category.description}</p>
        )}
        <p className="mt-4 font-display text-[11px] tracking-[0.3em] text-cyan/60">
          {String(total).padStart(2, "0")} ARTICLES IN THIS CATEGORY
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="panel py-20 text-center">
          <p className="font-jp text-lg text-muted">この分類にはまだ記事がありません</p>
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
        makeHref={(p) => (p > 1 ? `/categories/${slug}?page=${p}` : `/categories/${slug}`)}
      />
    </div>
  );
}
