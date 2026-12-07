import Link from "next/link";

import { PostStatus } from "@prisma/client";

import {
  BookmarkDoodle,
  Heart,
  NoteDoodle,
  Paperclip,
  Sparkle,
  Star,
} from "@/components/site/Doodles";
import { SmartImage } from "@/components/site/SmartImage";
import { getStats } from "@/lib/posts";
import { prisma } from "@/lib/prisma";
import { cn, formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

/** 装饰用的小柱状图：由数值确定，不依赖外部数据。 */
function bars(value: number) {
  const seed = String(value);
  return Array.from({ length: 8 }, (_, i) => {
    const n = Number(seed.padEnd(8, "7")) % 97;
    return 26 + ((n * (i + 3)) % 66);
  });
}

export default async function AdminDashboardPage() {
  const now = new Date();
  const [stats, recent, site, scheduledCount] = await Promise.all([
    getStats(),
    prisma.post.findMany({
      orderBy: { updatedAt: "desc" },
      take: 6,
      include: { category: true, tags: { include: { tag: true } } },
    }),
    prisma.siteSetting.findUnique({ where: { id: "site" } }),
    prisma.post.count({
      where: { status: PostStatus.PUBLISHED, publishedAt: { gt: now } },
    }),
  ]);

  const cards: {
    label: string;
    en: string;
    value: number;
    Icon: typeof NoteDoodle;
    tone: "azure" | "accent";
    extra: string;
  }[] = [
    {
      label: "文章总数",
      en: "notes",
      value: stats.posts + stats.drafts,
      Icon: NoteDoodle,
      tone: "azure",
      extra: "",
    },
    {
      label: "已发布",
      en: "published",
      value: stats.posts,
      Icon: Sparkle,
      tone: "azure",
      extra: scheduledCount > 0 ? `${scheduledCount} 篇定时` : "",
    },
    {
      label: "草稿",
      en: "drafts",
      value: stats.drafts,
      Icon: Heart,
      tone: "accent",
      extra: "",
    },
    {
      label: "分类 / 标签",
      en: "topics",
      value: stats.categories,
      Icon: BookmarkDoodle,
      tone: "accent",
      extra: `${stats.tags} 个标签`,
    },
  ];

  const today = new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "full",
    timeZone: "Asia/Shanghai",
  }).format(new Date());

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-brush text-[2.1rem] leading-none text-fg sm:text-[2.5rem]">
            内容控制台
            <Sparkle className="ml-2 inline h-5 w-5 -translate-y-2 text-accent" />
          </h1>
          <p className="mt-2.5 text-[13.5px] text-muted">
            {site?.siteName || "雪の間"} · {today}
          </p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary">
          <PenIcon />
          写新文章
        </Link>
      </header>

      {/* 指标卡 ------------------------------------------------------ */}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => {
          const chart = bars(card.value);
          return (
            <div
              key={card.label}
              className={`card relative p-5 ${i % 2 === 0 ? "-rotate-[0.35deg]" : "rotate-[0.35deg]"}`}
            >
              <span
                aria-hidden
                className={`tape absolute -right-3 -top-2 h-4 w-[52px] rotate-[12deg] ${
                  i % 2 === 0 ? "tape-blue opacity-85" : "opacity-80"
                }`}
              />
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[13px] text-muted">{card.label}</p>
                  <p className="hand mt-1 text-[15px] leading-none text-muted/70">{card.en}</p>
                </div>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                    card.tone === "accent"
                      ? "bg-accent/10 text-accent"
                      : "bg-azure/20 text-[rgb(var(--c-line))]"
                  }`}
                >
                  <card.Icon className="h-[18px] w-[18px]" />
                </span>
              </div>

              <p className="mt-3 flex items-baseline gap-2">
                <span className="font-brush text-[2.4rem] leading-none text-fg">
                  {String(card.value).padStart(2, "0")}
                </span>
                {card.extra && (
                  <span className="hand text-[16px] text-muted">/ {card.extra}</span>
                )}
              </p>

              <div className="mt-4 flex h-9 items-end gap-1" aria-hidden>
                {chart.map((h, j) => (
                  <span
                    key={j}
                    className={`flex-1 rounded-t-[2px] ${
                      card.tone === "accent" ? "bg-accent/45" : "bg-azure/45"
                    } ${j === chart.length - 1 ? (card.tone === "accent" ? "!bg-accent" : "!bg-[rgb(var(--c-line))]") : ""}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
        {/* 最近编辑 -------------------------------------------------- */}
        <section className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-line/20 px-5 py-3.5">
            <h2 className="flex items-center gap-2 font-brush text-[1.3rem] text-fg">
              <Paperclip className="h-4 w-4 text-azure" />
              最近编辑
            </h2>
            <Link
              href="/admin/posts"
              className="hand text-[16px] text-muted transition-colors hover:text-accent"
            >
              全部文章 ↗
            </Link>
          </div>

          {recent.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <p className="hand text-[20px] text-accent">本子还是空的</p>
              <p className="mt-2 text-sm text-muted">
                还没有文章。
                <Link href="/admin/posts/new" className="ml-1 text-accent hover:underline">
                  写第一篇
                </Link>
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-line/10">
              {recent.map((post) => {
                const scheduled =
                  post.status === PostStatus.PUBLISHED &&
                  !!post.publishedAt &&
                  post.publishedAt > now;
                return (
                  <li key={post.id}>
                    <Link
                      href={`/admin/posts/${post.id}/edit`}
                      className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-bg-soft"
                    >
                      <span className="relative block h-11 w-14 shrink-0 overflow-hidden rounded-[3px] border-[3px] border-white bg-line/[0.06] shadow-sm dark:border-panel">
                        {post.coverImage ? (
                          <SmartImage
                            src={post.coverImage}
                            alt=""
                            sizes="56px"
                            className="photo-img h-full w-full object-cover"
                          />
                        ) : (
                          <span className="paper-grid-fine grid h-full w-full place-items-center">
                            <NoteDoodle className="h-3.5 w-3.5 text-azure" />
                          </span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-brush text-[16px] text-fg/90">
                          {post.title}
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] text-muted">
                          {post.category?.name ?? "未分类"} · 更新于 {formatDateTime(post.updatedAt)}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "pill shrink-0",
                          scheduled
                            ? "pill-ink"
                            : post.status === PostStatus.PUBLISHED
                              ? "!border-transparent !bg-azure/20 !text-[rgb(var(--c-line))]"
                              : "!border-accent/30 !bg-accent/10",
                        )}
                      >
                        {scheduled ? "定时" : post.status === PostStatus.PUBLISHED ? "已发布" : "草稿"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* 右栏 ------------------------------------------------------ */}
        <aside className="space-y-5">
          <div className="card p-5">
            <h2 className="flex items-center gap-2 font-brush text-[1.3rem] text-fg">
              <Star className="h-4 w-4 text-accent" />
              快捷入口
            </h2>
            <div className="mt-4 space-y-2.5">
              {[
                ["文章管理", "创建、编辑、发布或删除", "/admin/posts"],
                ["定时队列", "查看排期中的文章", "/admin/posts?status=SCHEDULED"],
                ["分类管理", "整理文章的主题", "/admin/categories"],
                ["标签管理", "给笔记贴好贴纸", "/admin/tags"],
                ["站点设置", "站名、简介与链接", "/admin/settings"],
              ].map(([title, desc, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center justify-between gap-3 rounded-[10px_4px_12px_5px] border border-line/15 bg-bg-soft px-3.5 py-2.5 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-paper-sm"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-brush text-[15px] text-fg group-hover:text-accent">
                      {title}
                    </span>
                    <span className="block truncate text-[12px] text-muted">{desc}</span>
                  </span>
                  <span aria-hidden className="shrink-0 text-accent/70">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="note relative -rotate-[0.8deg] p-5">
            <span
              aria-hidden
              className="tape absolute -right-3 -top-2 h-4 w-[52px] rotate-[13deg] opacity-80"
            />
            <p className="font-brush text-[1.05rem] text-fg">今日小结</p>
            <p className="mt-2 text-[13px] leading-[1.9] text-fg/75">
              已发布 {stats.posts} 篇、草稿 {stats.drafts} 篇
              {scheduledCount > 0 ? `，定时队列里排着 ${scheduledCount} 篇` : ""}。
              慢慢写，别急着一次说完。
            </p>
            {scheduledCount > 0 && (
              <Link
                href="/admin/posts?status=SCHEDULED"
                className="hand mt-2 inline-block text-[15px] text-accent transition-colors hover:text-fg"
              >
                看看定时队列 →
              </Link>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function PenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 20l3.4-1.1L19 7.3 16.7 5 5.1 16.6Z" />
      <path d="M14.5 6.5 18 10" />
    </svg>
  );
}
