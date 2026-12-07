import Link from "next/link";

import { getTagsWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "标签", alternates: { canonical: "/tags" } };

export default async function TagsPage() {
  const tags = await getTagsWithCounts();
  const max = Math.max(1, ...tags.map((t) => t._count.posts));

  return (
    <div className="pt-6">
      <header className="mb-10">
        <p className="font-jp text-[11px] tracking-[0.42em] text-violet/60">タグ</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-jp text-3xl font-bold text-fg sm:text-4xl">标签</h1>
          <p className="text-xs tracking-wider text-muted">{tags.length} 个标签</p>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          更细粒度的关键词。字号越大，说明这个标签下的文章越多。
        </p>
      </header>

      {tags.length === 0 ? (
        <div className="panel py-20 text-center text-sm text-muted">还没有标签。</div>
      ) : (
        <div className="panel relative overflow-hidden p-8">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-cyan/10 blur-3xl" />
          <div className="relative flex flex-wrap items-center gap-x-4 gap-y-4">
            {tags
              .slice()
              .sort((a, b) => b._count.posts - a._count.posts)
              .map((tag) => {
                const weight = tag._count.posts / max;
                const size =
                  weight > 0.75
                    ? "text-2xl"
                    : weight > 0.45
                      ? "text-xl"
                      : weight > 0.2
                        ? "text-base"
                        : "text-sm";
                return (
                  <Link
                    key={tag.id}
                    href={`/tags/${tag.slug}`}
                    className={`group inline-flex items-baseline gap-1.5 font-jp ${size} text-fg/70 transition-colors hover:text-cyan`}
                  >
                    <span className="text-violet/40">#</span>
                    {tag.name}
                    <span className="font-sans text-[11px] text-muted/80">{tag._count.posts}</span>
                  </Link>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
