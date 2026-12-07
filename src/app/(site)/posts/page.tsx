import Link from "next/link";

import { Pagination } from "@/components/site/Pagination";
import { PostCard } from "@/components/site/PostCard";
import { SmartImage } from "@/components/site/SmartImage";
import {
  SearchDoodle,
  Sparkle,
  SpeechBubble,
  Star,
} from "@/components/site/Doodles";
import { getCategoriesWithCounts, listPublishedPosts } from "@/lib/posts";
import { cn, parsePage } from "@/lib/utils";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{
  q?: string;
  category?: string;
  tag?: string;
  page?: string;
}>;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const title = sp.q ? `搜索「${sp.q}」` : "文章";
  return { title, alternates: { canonical: "/posts" } };
}

export default async function PostsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const q = sp.q?.trim() || "";
  const category = sp.category || "";
  const tag = sp.tag || "";
  const requestedPage = parsePage(sp.page);

  const [{ posts, total, totalPages, page }, categories] = await Promise.all([
    listPublishedPosts({ page: requestedPage, q, category, tag }),
    getCategoriesWithCounts(),
  ]);

  const makeHref = (nextPage: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    return qs ? `/posts?${qs}` : "/posts";
  };

  return (
    <div>
      <header className="relative mb-8 pt-6">
        <p className="eyebrow text-muted">
          <Star className="h-3.5 w-3.5 text-accent" />
          index · 全部观察笔记
        </p>
        <div className="mt-2.5 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-brush text-[2.4rem] leading-none text-fg sm:text-[2.9rem]">
            文章
            <Sparkle className="ml-2 inline h-5 w-5 -translate-y-2 text-accent/80" />
          </h1>
          <span className="stamp -rotate-[1.5deg] text-[14px]">
            共 {String(total).padStart(2, "0")} 篇
          </span>
        </div>
        <p className="mt-3.5 max-w-2xl text-[14px] leading-[1.95] text-muted">
          关于代码、设计与日常生活的零散记录。可以按分类筛选，也可以直接搜索标题和内容。
        </p>
        <p className="hand mt-2 text-[17px] text-muted/80">
          第 {page} / {Math.max(1, totalPages)} 页
          {category ? ` · 分类：${category}` : ""}
          {tag ? ` · 标签：#${tag}` : ""}
        </p>
      </header>

      <div className="mb-9 space-y-4">
        <form action="/posts" method="get" className="flex flex-col gap-2 sm:flex-row" role="search">
          {category && <input type="hidden" name="category" value={category} />}
          {tag && <input type="hidden" name="tag" value={tag} />}
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/70">
              <SearchDoodle className="h-4 w-4" />
            </span>
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="搜索文章标题 / 内容…"
              className="field !pl-10"
              aria-label="搜索文章"
            />
          </div>
          <button type="submit" className="btn-primary shrink-0">
            搜索
          </button>
          {(q || category || tag) && (
            <Link href="/posts" className="btn-ghost shrink-0">
              重置
            </Link>
          )}
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <span className="hand mr-1 text-[16px] text-muted/70">筛选：</span>
          <Link
            href={q ? `/posts?q=${encodeURIComponent(q)}` : "/posts"}
            className={cn(
              "pill",
              !category && "!border-transparent !bg-accent !text-[rgb(var(--c-bg-soft))]",
            )}
          >
            全部
          </Link>
          {categories.map((cat) => {
            const active = category === cat.slug;
            const params = new URLSearchParams();
            if (q) params.set("q", q);
            if (!active) params.set("category", cat.slug);
            if (tag) params.set("tag", tag);
            const qs = params.toString();
            return (
              <Link
                key={cat.id}
                href={qs ? `/posts?${qs}` : "/posts"}
                className={cn(
                  "pill",
                  active && "!border-transparent !bg-accent !text-[rgb(var(--c-bg-soft))]",
                )}
              >
                {cat.name}
                <span className="hand ml-1 text-[15px] opacity-70">{cat._count.posts}</span>
              </Link>
            );
          })}
        </div>

        {tag && (
          <p className="text-[13px] text-muted">
            正在筛选标签：
            <span className="ml-1 font-brush text-[15px] text-accent">#{tag}</span>
          </p>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="card relative px-6 py-16 text-center">
          <span
            aria-hidden
            className="tape absolute -left-3 -top-2.5 h-5 w-[72px] rotate-[-12deg]"
          />
          <span
            aria-hidden
            className="tape tape-blue absolute -right-3 -bottom-2.5 h-5 w-[72px] rotate-[-8deg]"
          />
          <div className="relative mx-auto inline-block">
            <span className="sticker relative mx-auto block w-[92px] rotate-[2deg]">
              <span className="relative block aspect-[336/500] w-full">
                <SmartImage
                  src="/doodles/chibi-wave.webp"
                  alt=""
                  sizes="92px"
                  className="h-full w-full object-contain"
                />
              </span>
            </span>
            <SpeechBubble className="absolute -right-10 top-2 h-8 w-10 rotate-[8deg] text-accent/45" />
          </div>
          <p className="mt-4 hand text-[22px] text-accent">这一页是空白的</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-[1.9] text-muted">
            没有翻到符合条件的记录。试试换个关键词，或者把筛选条件清空再看看。
          </p>
          <Link href="/posts" className="btn-ghost mt-6 inline-flex">
            查看全部文章
          </Link>
        </div>
      ) : (
        <div className="grid gap-7 sm:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} makeHref={makeHref} />
    </div>
  );
}
