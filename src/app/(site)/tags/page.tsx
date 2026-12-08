import Link from "next/link";

import { CompassRose, Sparkle, Star } from "@/components/site/Doodles";
import { SmartImage } from "@/components/site/SmartImage";
import { getTagsWithCounts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "标签", alternates: { canonical: "/tags" } };

export default async function TagsPage() {
  const tags = await getTagsWithCounts();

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
        <div className="card relative p-7 sm:p-9">
          <div className="paper-grid-fine absolute inset-0 rounded-[inherit] opacity-70" aria-hidden />
          <div className="pointer-events-none absolute -top-9 right-7 hidden w-[96px] rotate-[5deg] sm:block">
            <span aria-hidden className="screentone absolute -left-4 top-8 h-14 w-14 rounded-full opacity-60" />
            <span className="sticker relative block w-full">
              <span className="relative block aspect-[384/500] w-full">
                <SmartImage
                  src="/doodles/chibi-neko.webp"
                  alt=""
                  sizes="96px"
                  className="h-full w-full object-contain"
                />
              </span>
            </span>
          </div>
          <div className="relative flex flex-wrap items-center gap-x-4 gap-y-5">
            {tags
              .slice()
              .sort((a, b) => b._count.posts - a._count.posts)
              .map((tag, i) => {
                const n = tag._count.posts;
                const max = Math.max(...tags.map((t) => t._count.posts));
                // 贴纸墙：字号随篇数相对缩放，最大的贴纸 2.7rem，最小的 1.05rem
                const rem = 1.05 + (n / max) * 1.65;
                const size =
                  rem > 2.2
                    ? "px-4 py-2"
                    : rem > 1.5
                      ? "px-3.5 py-1.5"
                      : "px-3 py-1";
                const tilt =
                  i % 5 === 0
                    ? "-rotate-[2deg]"
                    : i % 5 === 2
                      ? "rotate-[1.8deg]"
                      : i % 5 === 3
                        ? "-rotate-[1deg]"
                        : "";
                return (
                  <Link
                    key={tag.id}
                    href={`/tags/${tag.slug}`}
                    style={{ fontSize: `${rem.toFixed(2)}rem` }}
                    className={`group inline-flex items-baseline gap-1.5 rounded-[10px 4px 12px 5px] border border-line/15 bg-bg-soft font-brush ${size} ${tilt} text-fg/85 shadow-paper-sm transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-lift`}
                  >
                    <span className="text-accent">#</span>
                    {tag.name}
                    <span className="hand text-[0.55em] text-muted/80 group-hover:text-accent">
                      {tag._count.posts}
                    </span>
                  </Link>
                );
              })}
          </div>

          <div className="relative mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-dashed border-line/25 pt-4 text-[12px] text-muted">
            <span className="eyebrow">贴纸越大，文章越多</span>
            <span className="ml-auto flex items-baseline gap-1.5 font-brush">
              <span className="text-[1.05rem] text-fg/45">1 篇</span>
              <span className="text-line/40">→</span>
              <span className="text-[1.55rem] text-fg/55">2 篇</span>
              <span className="text-line/40">→</span>
              <span className="text-[2.1rem] text-fg/70">4 篇</span>
            </span>
          </div>
        </div>
      )}

      <div className="mt-10 flex items-center justify-center gap-3 text-muted">
        <CompassRose className="h-5 w-5 text-azure" />
        <span className="hand text-[17px]">想到什么，就翻什么</span>
        <Sparkle className="h-4 w-4 text-accent/70" />
      </div>
    </div>
  );
}
