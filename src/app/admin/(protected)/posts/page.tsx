import Link from "next/link";
import { Prisma, PostStatus } from "@prisma/client";

import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { Pagination } from "@/components/site/Pagination";
import { deletePostAction, togglePostStatusAction } from "@/lib/actions/posts";
import { prisma } from "@/lib/prisma";
import { clampPage, cn, formatDateTime, parsePage } from "@/lib/utils";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{
  q?: string;
  status?: string;
  page?: string;
  saved?: string;
  deleted?: string;
  published?: string;
  unpublished?: string;
  error?: string;
}>;

const PAGE_SIZE = 10;

export default async function AdminPostsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const q = sp.q?.trim() || "";
  const status = sp.status === "DRAFT" || sp.status === "PUBLISHED" ? sp.status : "ALL";
  const requestedPage = parsePage(sp.page);

  const where: Prisma.PostWhereInput = {
    ...(status !== "ALL" ? { status: status as PostStatus } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const total = await prisma.post.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = clampPage(requestedPage, totalPages);
  const posts = await prisma.post.findMany({
    where,
    include: { category: true },
    orderBy: { updatedAt: "desc" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  const makeHref = (nextPage: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status !== "ALL") params.set("status", status);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    return qs ? `/admin/posts?${qs}` : "/admin/posts";
  };

  const flash = sp.error
    ? { tone: "error", text: sp.error }
    : sp.saved
      ? { tone: "ok", text: "文章已保存。" }
      : sp.deleted
        ? { tone: "ok", text: "文章已删除。" }
        : sp.published
          ? { tone: "ok", text: "文章已发布。" }
          : sp.unpublished
            ? { tone: "ok", text: "文章已转为草稿。" }
            : null;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line/30 pb-4">
        <div>
          <p className="eyebrow text-cyan">POSTS / MANAGER</p>
          <h1 className="mt-1 font-display text-2xl text-fg">文章管理</h1>
          <p className="mt-1 font-mono text-[10px] text-muted">TOTAL {String(total).padStart(2, "0")}</p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary text-xs">
          + 新建文章
        </Link>
      </header>

      {flash && (
        <div
          className={cn(
            "border px-4 py-3 font-mono text-[11px]",
            flash.tone === "error"
              ? "border-cyan/60 bg-cyan/10 text-cyan"
              : "border-line/40 bg-panel text-fg",
          )}
        >
          {flash.text}
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1">
          {[
            ["ALL", "全部"],
            ["PUBLISHED", "已发布"],
            ["DRAFT", "草稿"],
          ].map(([value, label]) => {
            const params = new URLSearchParams();
            if (q) params.set("q", q);
            if (value !== "ALL") params.set("status", value);
            const qs = params.toString();
            return (
              <Link
                key={value}
                href={qs ? `/admin/posts?${qs}` : "/admin/posts"}
                className={cn(
                  "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors",
                  status === value
                    ? "border-cyan bg-cyan text-bg-soft"
                    : "border-line/30 bg-panel text-muted hover:border-cyan/60 hover:text-cyan",
                )}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <form action="/admin/posts" method="get" className="flex gap-2">
          {status !== "ALL" && <input type="hidden" name="status" value={status} />}
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="搜索标题或 slug…"
            className="field !w-56 !py-2 !text-xs"
          />
          <button type="submit" className="btn-ghost !px-3 !py-2 text-xs">
            搜索
          </button>
        </form>
      </div>

      <div className="panel overflow-hidden">
        {posts.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan">NO RECORDS</p>
            <p className="mt-3 text-sm text-muted">没有符合条件的文章。</p>
          </div>
        ) : (
          <ul className="divide-y divide-line/10">
            {posts.map((post) => {
              const scheduled =
                post.status === PostStatus.PUBLISHED &&
                Boolean(post.publishedAt) &&
                post.publishedAt!.getTime() > Date.now();
              return (
                <li key={post.id} className="px-4 py-4 transition-colors hover:bg-panel/30 sm:px-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
                            scheduled
                              ? "border-line/40 bg-pink text-bg-soft"
                              : post.status === PostStatus.PUBLISHED
                                ? "border-cyan/60 bg-cyan text-bg-soft"
                                : "border-line/40 bg-bg-soft text-muted",
                          )}
                        >
                          {scheduled ? "定时发布" : post.status === PostStatus.PUBLISHED ? "已发布" : "草稿"}
                        </span>
                        {post.category && (
                          <span className="font-mono text-[10px] text-pink">{post.category.name}</span>
                        )}
                        <span className="font-mono text-[10px] text-muted/70">/ {post.slug}</span>
                      </div>
                      <p className="mt-1.5 truncate text-sm font-medium text-fg">{post.title}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-muted">
                        更新于 {formatDateTime(post.updatedAt)}
                        {post.publishedAt ? ` · 发布于 ${formatDateTime(post.publishedAt)}` : ""}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className="border border-line/40 bg-panel px-3 py-1.5 font-mono text-[10px] text-fg transition-colors hover:border-cyan hover:text-cyan"
                      >
                        编辑
                      </Link>

                      <form action={togglePostStatusAction}>
                        <input type="hidden" name="id" value={post.id} />
                        <button
                          type="submit"
                          className="border border-line/30 bg-panel px-3 py-1.5 font-mono text-[10px] text-muted transition-colors hover:border-pink hover:text-pink"
                        >
                          {post.status === PostStatus.PUBLISHED ? "转草稿" : "发布"}
                        </button>
                      </form>

                      <ConfirmSubmit
                        action={deletePostAction}
                        fields={{ id: post.id }}
                        confirmText={`确定删除《${post.title}》吗？此操作不可撤销。`}
                      >
                        <button
                          type="submit"
                          className="border border-cyan/50 bg-panel px-3 py-1.5 font-mono text-[10px] text-cyan transition-colors hover:bg-cyan hover:text-bg-soft"
                        >
                          删除
                        </button>
                      </ConfirmSubmit>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} makeHref={makeHref} />
    </div>
  );
}
