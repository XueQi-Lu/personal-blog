import Link from "next/link";

import { Background } from "@/components/site/Background";
import { StickerBadge } from "@/components/site/StickerBadge";
import { SmartImage } from "@/components/site/SmartImage";
import { ArrowSquiggle, Sparkle, Star } from "@/components/site/Doodles";
import { getSite } from "@/lib/site";

export default async function NotFound() {
  const site = await getSite();

  return (
    <>
      <Background />
      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
        <div className="card relative w-full max-w-lg px-6 py-10 sm:px-10">
          <span
            aria-hidden
            className="tape absolute -left-4 -top-3 h-6 w-[78px] rotate-[-13deg]"
          />
          <span
            aria-hidden
            className="tape tape-blue absolute -right-4 -top-2 h-5 w-[64px] rotate-[11deg] opacity-85"
          />

          <StickerBadge className="mx-auto h-16 w-16" />

          <p className="hand mt-5 flex items-center justify-center gap-2 text-[18px] text-accent">
            <Star className="h-3.5 w-3.5" />
            这一页被撕掉了 · 404
          </p>

          <h1 className="mt-3 font-brush text-[4.4rem] leading-none text-fg sm:text-[6rem]">404</h1>

          <div className="pointer-events-none absolute -bottom-7 -right-6 hidden w-[104px] rotate-[6deg] sm:block">
            <span aria-hidden className="screentone absolute -left-5 top-6 h-16 w-16 rounded-full opacity-60" />
            <span className="sticker relative block w-full">
              <span className="relative block aspect-[336/500] w-full">
                <SmartImage
                  src="/doodles/chibi-wave.webp"
                  alt=""
                  sizes="104px"
                  className="h-full w-full object-contain"
                />
              </span>
            </span>
          </div>

          <p className="mt-4 font-brush text-[1.35rem] text-fg">页面找不到啦</p>
          <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-[1.95] text-muted">
            你要找的页面可能被移动、删除，或者从未存在过。不如回到首页，重新翻一翻。
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              回到首页
            </Link>
            <Link href="/posts" className="btn-ghost">
              浏览文章
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-muted">
            <ArrowSquiggle className="h-4 w-8 text-azure" />
            <span className="hand text-[16px]">
              {site.siteName} · {site.siteNameEn}
            </span>
            <Sparkle className="h-3.5 w-3.5 text-accent/70" />
          </div>
        </div>
      </div>
    </>
  );
}
