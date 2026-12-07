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
      <header className="relative mb-8 border-b border-line/30 pb-5 pt-6">
        <p className="eyebrow text-cyan">INDEX / ARCHIVE</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-3xl text-fg sm:text-4xl">文章</h1>
          <p className="stamp">TOTAL {String(total).padStart(2, "0")}</p>
        </div>
        <p className="mt-3 max-w-2xl font-mono text-[11px] leading-relaxed text-muted">
          关于代码、设计与二次元的零散记录。用分类和标签筛选，或者直接搜索标题。
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/55">
          <span>
            PAGE {String(page).padStart(2, "0")} / {String(Math.max(1, totalPages)).padStart(2, "0")}
          </span>
          <span>CATEGORY {category ? category.toUpperCase() : "ALL"}</span>
          {tag && <span>TAG #{tag}</span>}
        </div>
      </header>

      <div className="mb-8 space-y-4">
        <form action="/posts" method="get" className="flex flex-col gap-2 sm:flex-row" role="search">
          {category && <input type="hidden" name="category" value={category} />}
          {tag && <input type="hidden" name="tag" value={tag} />}
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/70">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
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
            <Link href="/posts" className="btn-ghost shrink-0 !text-muted">
              重置
            </Link>
          )}
        </form>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/55">
            FILTER
          </span>
          <Link
            href={q ? `/posts?q=${encodeURIComponent(q)}` : "/posts"}
            className={cn(
              "border px-2.5 py-1 font-mono text-[10px] tracking-[0.05em] transition-colors",
              !category
                ? "border-cyan bg-cyan text-bg-soft"
                : "border-line/30 bg-panel text-muted hover:border-cyan/60 hover:text-cyan",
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
                  "border px-2.5 py-1 font-mono text-[10px] tracking-[0.05em] transition-colors",
                  active
                    ? "border-cyan bg-cyan text-bg-soft"
                    : "border-line/30 bg-panel text-muted hover:border-cyan/60 hover:text-cyan",
                )}
              >
                {cat.name}
                <span className="ml-1.5 font-mono text-[9px] opacity-70">{cat._count.posts}</span>
              </Link>
            );
          })}
        </div>

        {tag && (
          <p className="font-mono text-[10px] text-muted">
            正在筛选标签：
            <span className="ml-1 text-pink">#{tag}</span>
          </p>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="panel py-20 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">NO SIGNAL</p>
          <p className="mt-3 font-display text-lg text-muted">没有匹配的文章</p>
          <p className="mt-2 font-mono text-[11px] text-muted/85">
            试试换个关键词，或者清空筛选条件。
          </p>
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
