"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Sparkle, Star } from "@/components/site/Doodles";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center py-16 text-center">
      <div className="card relative w-full max-w-lg px-6 py-10 sm:px-10">
        <span aria-hidden className="tape absolute -left-4 -top-3 h-6 w-[78px] rotate-[-13deg]" />
        <span
          aria-hidden
          className="tape tape-blue absolute -right-4 -top-2 h-5 w-[64px] rotate-[11deg] opacity-85"
        />

        <p className="hand mt-2 flex items-center justify-center gap-2 text-[18px] text-accent">
          <Star className="h-3.5 w-3.5" />
          这一页被水打湿了
        </p>

        <h1 className="mt-3 font-brush text-[2.4rem] leading-tight text-fg sm:text-[3rem]">
          暂时翻不开
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-[13.5px] leading-[1.95] text-muted">
          读取内容时出了点问题。可以先重试一次，或者回到首页重新翻一翻。
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">
            再试一次
          </button>
          <Link href="/" className="btn-ghost">
            回到首页
          </Link>
        </div>

        {error.digest ? (
          <p className="mt-7 flex items-center justify-center gap-2 font-mono text-[11px] text-muted/80">
            <Sparkle className="h-3 w-3 text-accent/70" />
            {error.digest}
          </p>
        ) : null}
      </div>
    </div>
  );
}
