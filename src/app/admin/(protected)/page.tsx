import Link from "next/link";

import { PostStatus } from "@prisma/client";

import { getStats } from "@/lib/posts";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [stats, recent, site] = await Promise.all([
    getStats(),
    prisma.post.findMany({
      orderBy: { updatedAt: "desc" },
      take: 6,
      include: { category: true, tags: { include: { tag: true } } },
    }),
    prisma.siteSetting.findUnique({ where: { id: "site" } }),
  ]);

  const cards = [
    { label: "已发布", value: stats.posts, jp: "公開中", accent: "text-cyan" },
    { label: "草稿", value: stats.drafts, jp: "下書き", accent: "text-pink" },
    { label: "分类", value: stats.categories, jp: "カテゴリ", accent: "text-violet" },
    { label: "标签", value: stats.tags, jp: "タグ", accent: "text-fg" },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-jp text-[11px] tracking-[0.4em] text-cyan/60">ダッシュボード</p>
          <h1 className="mt-1 font-jp text-2xl font-bold text-fg">概览</h1>
          <p className="mt-1 text-xs text-muted">
            {site?.siteName || "雪の間"} · 今天是{" "}
            {new Intl.DateTimeFormat("zh-CN", {
              dateStyle: "full",
              timeZone: "Asia/Shanghai",
            }).format(new Date())}
          </p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary text-xs">
          + 写新文章
        </Link>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="panel relative overflow-hidden p-5">
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan/10 blur-2xl" />
            <p className="text-[11px] tracking-[0.3em] text-muted">{card.jp}</p>
            <p className={`mt-2 font-display text-3xl ${card.accent}`}>
              {String(card.value).padStart(2, "0")}
            </p>
            <p className="mt-1 text-xs text-muted">{card.label}</p>
          </div>
        ))}
      </section>

      <section className="panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-line/20 px-5 py-3.5">
          <h2 className="font-jp text-sm font-bold text-fg">最近编辑</h2>
          <Link href="/admin/posts" className="text-[11px] text-muted hover:text-cyan">
            全部文章 →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="px-5 py-14 text-center text-sm text-muted">
            还没有文章。
            <Link href="/admin/posts/new" className="ml-1 text-cyan">
              写第一篇
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line/10">
            {recent.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-panel/40"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-fg/90">{post.title}</p>
                    <p className="mt-0.5 truncate text-[11px] text-muted">
                      {post.category?.name ?? "未分类"} · 更新于 {formatDateTime(post.updatedAt)}
                    </p>
                  </div>
                  <span
                    className={
                      post.status === PostStatus.PUBLISHED
                        ? "shrink-0 rounded-full border border-cyan/40 bg-cyan/5 px-2 py-0.5 text-[11px] text-cyan"
                        : "shrink-0 rounded-full border border-pink/40 bg-pink/5 px-2 py-0.5 text-[11px] text-pink"
                    }
                  >
                    {post.status === PostStatus.PUBLISHED ? "已发布" : "草稿"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          ["文章管理", "创建、编辑、发布或删除文章", "/admin/posts", "記事"],
          ["分类管理", "整理文章的主题分类", "/admin/categories", "カテゴリ"],
          ["站点设置", "站名、简介与社交链接", "/admin/settings", "設定"],
        ].map(([title, desc, href, jp]) => (
          <Link
            key={href}
            href={href}
            className="group rounded-2xl border border-line/20 bg-panel/35 p-5 transition-colors hover:border-cyan/40"
          >
            <p className="font-display text-[9px] tracking-[0.3em] text-cyan/50">{jp}</p>
            <p className="mt-1.5 text-sm font-medium text-fg group-hover:text-cyan">{title}</p>
            <p className="mt-1 text-[11px] text-muted">{desc}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
