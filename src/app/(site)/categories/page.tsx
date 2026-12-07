import Link from "next/link";

import { getCategoriesWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "分类", alternates: { canonical: "/categories" } };

export default async function CategoriesPage() {
  const categories = await getCategoriesWithCounts();
  const total = categories.reduce((sum, c) => sum + c._count.posts, 0);

  return (
    <div className="pt-6">
      <header className="mb-8 border-b-[3px] border-line pb-5">
        <p className="eyebrow text-cyan">カテゴリ / TOPICS</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-manga text-3xl text-fg sm:text-4xl">分类</h1>
          <p className="border-2 border-line bg-panel px-2.5 py-1 font-display text-[10px] tracking-[0.16em] text-muted shadow-comic-sm">
            {categories.length} 个分类 · <span className="text-cyan">{total}</span> 篇文章
          </p>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          按主题归档的全部文章。找到你感兴趣的那一类，然后一头扎进去。
        </p>
      </header>

      {categories.length === 0 ? (
        <div className="panel py-20 text-center text-sm text-muted">还没有分类。</div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group relative overflow-hidden border-[3px] border-line bg-panel p-6 shadow-comic transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_rgb(var(--c-cyan))]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-1 -top-3 font-manga text-6xl leading-none text-line/[0.07]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-display text-[10px] tracking-[0.24em] text-cyan">
                {String(cat._count.posts).padStart(2, "0")} POSTS
              </p>
              <h2 className="mt-2 font-manga text-xl text-fg transition-colors group-hover:text-cyan">
                {cat.name}
              </h2>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                {cat.description || "查看这个分类下的全部文章"}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 border-t-2 border-line/15 pt-3 text-xs text-muted transition-all group-hover:gap-2.5 group-hover:text-cyan">
                浏览 <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
