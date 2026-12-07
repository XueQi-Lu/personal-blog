import Link from "next/link";

import { Background } from "@/components/site/Background";
import { getSite } from "@/lib/site";

export default async function NotFound() {
  const site = await getSite();

  return (
    <>
      <Background />
      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-[11px] tracking-[0.5em] text-cyan/60">SIGNAL LOST</p>
        <h1 className="neon-text mt-4 font-display text-7xl font-black sm:text-9xl">404</h1>
        <p className="mt-2 font-jp text-lg text-fg/80">ページが見つかりません</p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          你要找的页面可能被移动、删除，或者从未存在过。就像某个平行世界里的信号，接收不到了。
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            回到首页
          </Link>
          <Link href="/posts" className="btn-ghost">
            浏览文章
          </Link>
        </div>
        <p className="mt-16 font-jp text-[10px] tracking-[0.4em] text-muted/40">
          {site.siteName} / {site.siteNameEn}
        </p>
      </div>
    </>
  );
}
