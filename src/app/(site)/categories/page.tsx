import Link from "next/link";

import { getCategoriesWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "分类", alternates: { canonical: "/categories" } };

export default async function CategoriesPage() {
  const categories = await getCategoriesWithCounts();
  const total = categories.reduce((sum, c) => sum + c._count.posts, 0);

  return (
    <div className="pt-6">
      <header className="mb-8 border-b border-line/30 pb-5">
        <p className="eyebrow text-cyan">TOPICS / INDEX</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-3xl text-fg sm:text-4xl">分类</h1>
          <p className="stamp">
            {String(categories.length).padStart(2, "0")} FILES · {total} LOGS
          </p>
        </div>
        <p className="mt-3 max-w-2xl font-mono text-[11px] leading-relaxed text-muted">
          按主题归档的全部文章。找到你感兴趣的那一类，然后一头扎进去。
        </p>
      </header>

      {categories.length === 0 ? (
        <div className="panel py-20 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">EMPTY INDEX</p>
          <p className="mt-3 text-sm text-muted">还没有分类。</p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group relative overflow-hidden border border-line/50 bg-panel p-6 shadow-print-sm transition-all hover:-translate-y-0.5 hover:border-cyan/70 hover:shadow-print"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-1 top-2 font-display text-[4.5rem] leading-none text-line/[0.06]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="relative font-mono text-[9px] uppercase tracking-[0.22em] text-cyan">
                {String(cat._count.posts).padStart(2, "0")} POSTS
              </p>
              <h2 className="relative mt-2 font-display text-xl text-fg transition-colors group-hover:text-cyan">
                {cat.name}
              </h2>
              <p className="relative mt-2 line-clamp-2 font-mono text-[11px] leading-relaxed text-muted">
                {cat.description || "查看这个分类下的全部文章"}
              </p>
              <span className="relative mt-5 inline-flex items-center gap-1.5 border-t border-line/15 pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-all group-hover:gap-2.5 group-hover:text-cyan">
                浏览 <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
