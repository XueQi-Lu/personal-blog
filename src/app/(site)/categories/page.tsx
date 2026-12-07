import Link from "next/link";

import { getCategoriesWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "分类", alternates: { canonical: "/categories" } };

export default async function CategoriesPage() {
  const categories = await getCategoriesWithCounts();
  const total = categories.reduce((sum, c) => sum + c._count.posts, 0);

  return (
    <div className="pt-6">
      <header className="mb-10">
        <p className="font-jp text-[11px] tracking-[0.42em] text-cyan/60">カテゴリ</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-jp text-3xl font-bold text-fg sm:text-4xl">分类</h1>
          <p className="text-xs tracking-wider text-muted">
            {categories.length} 个分类 · {total} 篇文章
          </p>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          按主题归档的全部文章。找到你感兴趣的那一类，然后一头扎进去。
        </p>
      </header>

      {categories.length === 0 ? (
        <div className="panel py-20 text-center text-sm text-muted">还没有分类。</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-line/20 bg-panel/35 p-6 transition-all hover:-translate-y-0.5 hover:border-cyan/40"
            >
              <span className="pointer-events-none absolute right-4 top-3 font-display text-5xl text-fg/[0.04]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-violet/10 blur-2xl" />
              <p className="font-display text-[11px] tracking-[0.3em] text-cyan/60">
                {String(cat._count.posts).padStart(2, "0")} POSTS
              </p>
              <h2 className="mt-2 font-jp text-xl font-bold text-fg group-hover:text-cyan">
                {cat.name}
              </h2>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                {cat.description || "查看这个分类下的全部文章"}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-xs text-muted transition-all group-hover:gap-2 group-hover:text-cyan">
                浏览 <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
