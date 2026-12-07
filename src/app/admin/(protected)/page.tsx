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
    { label: "已发布", value: stats.posts, code: "01", en: "PUBLISHED", accent: "text-cyan" },
    { label: "草稿", value: stats.drafts, code: "02", en: "DRAFTS", accent: "text-pink" },
    { label: "分类", value: stats.categories, code: "03", en: "TOPICS", accent: "text-fg" },
    { label: "标签", value: stats.tags, code: "04", en: "KEYWORDS", accent: "text-fg" },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line/30 pb-4">
        <div>
          <p className="eyebrow text-cyan">DASHBOARD / CONTROL</p>
          <h1 className="mt-1 font-display text-2xl text-fg">概览</h1>
          <p className="mt-1 font-mono text-[10px] text-muted">
            {site?.siteName || "雪の間"} ·{" "}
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
            <span className="absolute right-3 top-3 font-mono text-[8px] tracking-[0.18em] text-muted/40">
              {card.code}
            </span>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">{card.en}</p>
            <p className={`mt-2 font-display text-4xl leading-none ${card.accent}`}>
              {String(card.value).padStart(2, "0")}
            </p>
            <p className="mt-3 border-t border-line/15 pt-2 font-mono text-[10px] text-muted">
              {card.label}
            </p>
          </div>
        ))}
      </section>

      <section className="panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-line/25 px-5 py-3.5">
          <div>
            <p className="eyebrow text-cyan">RECENT / 记录</p>
            <h2 className="mt-1 font-display text-sm text-fg">最近编辑</h2>
          </div>
          <Link
            href="/admin/posts"
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted hover:text-cyan"
          >
            全部文章 ↗
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan">NO RECORDS</p>
            <p className="mt-3 text-sm text-muted">
              还没有文章。
              <Link href="/admin/posts/new" className="ml-1 text-cyan">
                写第一篇
              </Link>
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-line/10">
            {recent.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-bg-soft"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-fg/90">{post.title}</p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-muted">
                      {post.category?.name ?? "未分类"} · 更新于 {formatDateTime(post.updatedAt)}
                    </p>
                  </div>
                  <span
                    className={
                      post.status === PostStatus.PUBLISHED
                        ? "shrink-0 border border-cyan/60 bg-cyan px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-bg-soft"
                        : "shrink-0 border border-line/40 bg-bg-soft px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted"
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
          ["01", "文章管理", "创建、编辑、发布或删除文章", "/admin/posts", "POSTS"],
          ["02", "分类管理", "整理文章的主题分类", "/admin/categories", "TOPICS"],
          ["03", "站点设置", "站名、简介与社交链接", "/admin/settings", "CONFIG"],
        ].map(([code, title, desc, href, en]) => (
          <Link
            key={href}
            href={href}
            className="group border border-line/40 bg-panel p-5 shadow-print-sm transition-all hover:-translate-y-0.5 hover:border-cyan/70 hover:shadow-print"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan">{en}</p>
              <span className="font-mono text-[8px] text-muted/40">{code}</span>
            </div>
            <p className="mt-2 font-display text-sm text-fg group-hover:text-cyan">{title}</p>
            <p className="mt-1 font-mono text-[10px] text-muted">{desc}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
