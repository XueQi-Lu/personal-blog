import Link from "next/link";

import { CompassRose, Sparkle, Star } from "@/components/site/Doodles";
import { getCategoriesWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "分类", alternates: { canonical: "/categories" } };

export default async function CategoriesPage() {
  const categories = await getCategoriesWithCounts();
  const total = categories.reduce((sum, c) => sum + c._count.posts, 0);

  return (
    <div className="pt-6">
      <header className="mb-9">
        <p className="eyebrow text-muted">
          <Star className="h-3.5 w-3.5 text-accent" />
          topics · 按主题整理
        </p>
        <div className="mt-2.5 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-brush text-[2.4rem] leading-none text-fg sm:text-[2.9rem]">分类</h1>
          <span className="stamp -rotate-[1.5deg] text-[14px]">
            {String(categories.length).padStart(2, "0")} 类 · {total} 篇
          </span>
        </div>
        <p className="mt-3.5 max-w-2xl text-[14px] leading-[1.95] text-muted">
          按主题归档的全部文章。找到你感兴趣的那一类，然后慢慢翻。
        </p>
      </header>

      {categories.length === 0 ? (
        <div className="card px-6 py-20 text-center">
          <p className="hand text-[20px] text-accent">还没有分类</p>
          <p className="mt-2 text-sm text-muted">在后台新建分类，文章就有地方住了。</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="card group relative p-6 transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <span
                aria-hidden
                className={`tape absolute -left-4 -top-2 h-5 w-[62px] rotate-[-12deg] ${
                  i % 2 === 0 ? "tape-blue" : "opacity-85"
                }`}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-2 right-3 font-brush text-[4.2rem] leading-none text-line/[0.07]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="relative hand text-[17px] text-accent">
                {String(cat._count.posts).padStart(2, "0")} 篇
              </p>
              <h2 className="relative mt-1 font-brush text-[1.55rem] leading-tight text-fg transition-colors group-hover:text-accent">
                {cat.name}
              </h2>
              <p className="relative mt-2 line-clamp-2 text-[13px] leading-[1.9] text-muted">
                {cat.description || "查看这个分类下的全部文章"}
              </p>
              <span className="relative mt-5 inline-flex items-center gap-1.5 border-t border-dashed border-line/25 pt-3 text-[13px] text-muted transition-all group-hover:gap-2.5 group-hover:text-accent">
                浏览 <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-10 flex items-center justify-center gap-3 text-muted">
        <CompassRose className="h-5 w-5 text-azure" />
        <span className="hand text-[17px]">挑一类，慢慢看</span>
        <Sparkle className="h-4 w-4 text-accent/70" />
      </div>
    </div>
  );
}
