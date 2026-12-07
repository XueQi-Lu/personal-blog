import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Pagination } from "@/components/site/Pagination";
import { PostCard } from "@/components/site/PostCard";
import { Sparkle } from "@/components/site/Doodles";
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
      <header className="card relative mb-9 p-6 sm:p-8">
        <span
          aria-hidden
          className="tape tape-blue absolute -left-3 -top-2.5 h-6 w-[76px] rotate-[-12deg]"
        />
        <span
          aria-hidden
          className="tape absolute -right-3 -top-2 h-5 w-[64px] rotate-[11deg] opacity-85"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-2 right-4 font-brush text-[3.2rem] leading-none text-line/[0.07] sm:text-[4.4rem]"
        >
          标签
        </span>
        <div className="relative">
          <Link
            href="/tags"
            className="hand text-[17px] text-muted transition-colors hover:text-accent"
          >
            ← 全部标签
          </Link>
          <h1 className="mt-2.5 font-brush text-[2.2rem] leading-tight text-fg sm:text-[2.8rem]">
            <span className="text-accent">#</span>
            {tag.name}
            <Sparkle className="ml-2 inline h-5 w-5 -translate-y-1.5 text-azure" />
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="stamp rotate-[-1.5deg] text-[14px]">
              共 {String(total).padStart(2, "0")} 篇
            </span>
            <span className="stamp-outline px-2.5 py-1 text-[13px]">{tag.slug}</span>
          </div>
        </div>
      </header>

      {posts.length === 0 ? (
        <div className="card px-6 py-20 text-center">
          <p className="hand text-[20px] text-accent">这里还空着</p>
          <p className="mt-2 text-sm text-muted">这个标签下还没有文章。</p>
          <Link href="/posts" className="btn-ghost mt-6 inline-flex">
            去看全部文章
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
