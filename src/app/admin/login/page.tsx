import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

import { LoginForm } from "@/app/admin/login/LoginForm";
import { Background } from "@/components/site/Background";
import { StickerBadge } from "@/components/site/StickerBadge";
import { Heart, Sparkle } from "@/components/site/Doodles";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "登录", robots: { index: false } };

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <>
      <Background />
      <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-7 text-center">
            <StickerBadge className="mx-auto h-16 w-16" />
            <p className="hand mt-4 text-[18px] text-muted">control room</p>
            <h1 className="mt-1 font-brush text-[1.9rem] leading-tight text-fg">后台登录</h1>
            <p className="mt-1.5 text-[13px] text-muted">管理文章、分类与标签</p>
          </div>

          <div className="card relative p-6">
            <span
              aria-hidden
              className="tape absolute -left-3 -top-2.5 h-5 w-[72px] rotate-[-13deg]"
            />
            <span
              aria-hidden
              className="tape tape-blue absolute -right-3 -top-2 h-5 w-[62px] rotate-[11deg] opacity-85"
            />
            <p className="mb-5 flex items-center justify-center gap-2 font-brush text-[1.05rem] text-fg">
              <Heart className="h-4 w-4 text-accent" />
              打开今天的小本子
              <Sparkle className="h-4 w-4 text-azure" />
            </p>
            <LoginForm />
          </div>

          <div className="mt-6 flex items-center justify-between text-[12.5px] text-muted">
            <Link href="/" className="transition-colors hover:text-accent">
              ← 返回站点
            </Link>
            <span className="hand text-[16px]">no. 07</span>
          </div>
        </div>
      </div>
    </>
  );
}
