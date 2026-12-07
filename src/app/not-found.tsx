import Link from "next/link";

import { Background } from "@/components/site/Background";
import { MissionPatch } from "@/components/site/MissionPatch";
import { getSite } from "@/lib/site";

export default async function NotFound() {
  const site = await getSite();

  return (
    <>
      <Background />
      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
        <div className="blueprint panel relative w-full max-w-lg px-6 py-10 sm:px-10">
          <div className="tech-grid-fine absolute inset-0 opacity-70" aria-hidden />
          <div className="relative">
            <div className="mx-auto flex justify-center">
              <MissionPatch id="patch-404" className="h-16 w-16 text-fg/60" />
            </div>
            <p className="eyebrow mt-5 justify-center text-cyan">SIGNAL LOST / 404</p>
            <h1 className="mt-3 font-display text-[5rem] leading-none text-fg sm:text-[7rem]">404</h1>
            <p className="mt-3 font-display text-lg text-fg">页面未找到</p>
            <p className="mx-auto mt-3 max-w-md font-mono text-[11px] leading-relaxed text-muted">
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
            <p className="mt-8 font-mono text-[8px] uppercase tracking-[0.3em] text-muted/60">
              {site.siteName} / {site.siteNameEn} · SEQ 404
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
