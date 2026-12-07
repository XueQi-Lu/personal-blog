import Link from "next/link";

import { Background } from "@/components/site/Background";
import { getSite } from "@/lib/site";

export default async function NotFound() {
  const site = await getSite();

  return (
    <>
      <Background />
      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
        <div className="panel relative w-full max-w-lg px-6 py-10 sm:px-10">
          <div className="halftone-soft absolute inset-0 opacity-60" aria-hidden />
          <div className="relative">
            <p className="eyebrow justify-center text-cyan">SIGNAL LOST / 404</p>
            <h1 className="fx mt-3 font-manga text-[6rem] leading-none sm:text-[8rem]">404</h1>
            <p className="mt-3 font-manga text-lg text-fg">ページが見つかりません</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              你要找的页面可能被移动、删除，或者从未存在过。就像某个平行世界里的信号，接收不到了。
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/" className="btn-primary">
                回到首页
              </Link>
              <Link href="/posts" className="btn-ghost">
                浏览文章
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-10 font-manga text-[11px] tracking-[0.4em] text-muted/60">
          {site.siteName} / {site.siteNameEn}
        </p>
      </div>
    </>
  );
}
