import Link from "next/link";

import { getTagsWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "标签", alternates: { canonical: "/tags" } };

export default async function TagsPage() {
  const tags = await getTagsWithCounts();
  const max = Math.max(1, ...tags.map((t) => t._count.posts));

  return (
    <div className="pt-6">
      <header className="mb-8 border-b border-line/30 pb-5">
        <p className="eyebrow text-cyan">KEYWORDS / CLOUD</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-3xl text-fg sm:text-4xl">标签</h1>
          <p className="stamp">{String(tags.length).padStart(2, "0")} KEYWORDS</p>
        </div>
        <p className="mt-3 max-w-2xl font-mono text-[11px] leading-relaxed text-muted">
          更细粒度的关键词。字号越大，说明这个标签下的文章越多。
        </p>
      </header>

      {tags.length === 0 ? (
        <div className="panel py-20 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">EMPTY INDEX</p>
          <p className="mt-3 text-sm text-muted">还没有标签。</p>
        </div>
      ) : (
        <div className="blueprint panel relative overflow-hidden p-8">
          <div className="tech-grid-fine absolute inset-0 opacity-60" aria-hidden />
          <div className="relative flex flex-wrap items-center gap-x-5 gap-y-4">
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
                    className={`group inline-flex items-baseline gap-1.5 border-b border-transparent pb-0.5 font-display ${size} text-fg/75 transition-colors hover:border-cyan hover:text-cyan`}
                  >
                    <span className="font-mono text-cyan/70">#</span>
                    {tag.name}
                    <span className="font-mono text-[10px] text-muted/70">{tag._count.posts}</span>
                  </Link>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
