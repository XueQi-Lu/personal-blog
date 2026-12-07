import Link from "next/link";

import { Pagination } from "@/components/site/Pagination";
import { PostCard } from "@/components/site/PostCard";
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
      <header className="relative mb-10 pt-6">
        <p className="font-jp text-[11px] tracking-[0.42em] text-cyan/60">記事一覧</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-jp text-3xl font-bold text-fg sm:text-4xl">文章</h1>
          <p className="text-xs tracking-wider text-muted">
            共 <span className="font-display text-cyan">{String(total).padStart(2, "0")}</span> 篇
          </p>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          关于代码、设计与二次元的零散记录。用分类和标签筛选，或者直接搜索标题。
        </p>
      </header>

      <div className="mb-8 space-y-4">
        <form action="/posts" method="get" className="flex gap-2" role="search">
          {category && <input type="hidden" name="category" value={category} />}
          {tag && <input type="hidden" name="tag" value={tag} />}
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/80">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </span>
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="搜索文章标题 / 内容…"
              className="field pl-10"
              aria-label="搜索文章"
            />
          </div>
          <button type="submit" className="btn-ghost shrink-0">
            搜索
          </button>
          {(q || category || tag) && (
            <Link href="/posts" className="btn-ghost shrink-0 text-muted">
              重置
            </Link>
          )}
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={q ? `/posts?q=${encodeURIComponent(q)}` : "/posts"}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs transition-colors",
              !category
                ? "border-cyan/50 bg-cyan/10 text-cyan"
                : "border-line/30 text-muted hover:border-cyan/40 hover:text-cyan",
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
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  active
                    ? "border-cyan/50 bg-cyan/10 text-cyan"
                    : "border-line/30 text-muted hover:border-cyan/40 hover:text-cyan",
                )}
              >
                {cat.name}
                <span className="ml-1.5 text-[11px] opacity-60">{cat._count.posts}</span>
              </Link>
            );
          })}
        </div>

        {tag && (
          <p className="text-xs text-muted">
            正在筛选标签：
            <span className="ml-1 text-violet">#{tag}</span>
          </p>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="panel py-20 text-center">
          <p className="font-jp text-lg text-muted">該当する記事がありません</p>
          <p className="mt-2 text-sm text-muted/85">试试换个关键词，或者清空筛选条件。</p>
          <Link href="/posts" className="btn-ghost mt-6">
            查看全部文章
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} makeHref={makeHref} />
    </div>
  );
}
