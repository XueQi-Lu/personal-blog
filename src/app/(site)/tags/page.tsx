import Link from "next/link";

import { Sparkle, Star } from "@/components/site/Doodles";
import { getTagsWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "标签", alternates: { canonical: "/tags" } };

export default async function TagsPage() {
  const tags = await getTagsWithCounts();
  const max = Math.max(1, ...tags.map((t) => t._count.posts));

  return (
    <div className="pt-6">
      <header className="mb-9">
        <p className="eyebrow text-muted">
          <Star className="h-3.5 w-3.5 text-accent" />
          keywords · 贴纸墙
        </p>
        <div className="mt-2.5 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-brush text-[2.4rem] leading-none text-fg sm:text-[2.9rem]">
            标签
            <Sparkle className="ml-2 inline h-5 w-5 -translate-y-2 text-azure" />
          </h1>
          <span className="stamp -rotate-[1.5deg] text-[14px]">
            {String(tags.length).padStart(2, "0")} 个关键词
          </span>
        </div>
        <p className="mt-3.5 max-w-2xl text-[14px] leading-[1.95] text-muted">
          更细粒度的关键词。字号越大，说明这个标签下的文章越多。
        </p>
      </header>

      {tags.length === 0 ? (
        <div className="card px-6 py-20 text-center">
          <p className="hand text-[20px] text-accent">一张贴纸都没有</p>
          <p className="mt-2 text-sm text-muted">还没有标签。</p>
        </div>
      ) : (
        <div className="card relative overflow-hidden p-7 sm:p-9">
          <div className="paper-grid-fine absolute inset-0 opacity-70" aria-hidden />
          <div className="relative flex flex-wrap items-center gap-x-4 gap-y-4">
            {tags
              .slice()
              .sort((a, b) => b._count.posts - a._count.posts)
              .map((tag, i) => {
                const weight = tag._count.posts / max;
                const size =
                  weight > 0.75
                    ? "text-[1.65rem]"
                    : weight > 0.45
                      ? "text-[1.4rem]"
                      : weight > 0.2
                        ? "text-[1.2rem]"
                        : "text-[1.05rem]";
                const tilt = i % 4 === 0 ? "-rotate-[1.6deg]" : i % 4 === 2 ? "rotate-[1.6deg]" : "";
                return (
                  <Link
                    key={tag.id}
                    href={`/tags/${tag.slug}`}
                    className={`group inline-flex items-baseline gap-1.5 rounded-[10px 4px 12px 5px] border border-line/15 bg-bg-soft px-3 py-1.5 font-brush ${size} ${tilt} text-fg/85 shadow-paper-sm transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-lift`}
                  >
                    <span className="text-accent">#</span>
                    {tag.name}
                    <span className="hand text-[15px] text-muted/80 group-hover:text-accent">
                      {tag._count.posts}
                    </span>
                  </Link>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
