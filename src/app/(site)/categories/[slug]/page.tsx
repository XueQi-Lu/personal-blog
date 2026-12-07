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
      <header className="blueprint relative mb-10 overflow-hidden border border-line/50 bg-panel p-6 shadow-print sm:p-8">
        <div className="tech-grid-fine absolute inset-0 opacity-70" aria-hidden />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-5 right-3 font-display text-[3.4rem] leading-none text-line/[0.06] sm:text-[5rem]"
        >
          CATEGORY
        </span>
        <div className="relative">
          <Link
            href="/categories"
            className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted hover:text-cyan"
          >
            ← ALL TOPICS
          </Link>
          <h1 className="mt-3 font-display text-3xl text-fg sm:text-4xl">{category.name}</h1>
          {category.description && (
            <p className="mt-3 max-w-2xl font-mono text-[11px] leading-relaxed text-muted">
              {category.description}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="stamp">{String(total).padStart(2, "0")} ARTICLES</span>
            <span className="stamp !border-line/35 !text-muted">SLUG / {category.slug}</span>
          </div>
        </div>
      </header>

      {posts.length === 0 ? (
        <div className="panel py-20 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">NO SIGNAL</p>
          <p className="mt-3 font-display text-lg text-muted">这个分类下还没有文章</p>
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
