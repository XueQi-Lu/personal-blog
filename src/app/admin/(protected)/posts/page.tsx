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
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-jp text-[11px] tracking-[0.4em] text-cyan/60">記事管理</p>
          <h1 className="mt-1 font-jp text-2xl font-bold text-fg">文章管理</h1>
          <p className="mt-1 text-xs text-muted">共 {total} 篇</p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary text-xs">
          + 新建文章
        </Link>
      </header>

      {flash && (
        <div
          className={cn(
            "rounded-xl border px-4 py-3 text-sm",
            flash.tone === "error"
              ? "border-pink/40 bg-pink/10 text-pink"
              : "border-cyan/40 bg-cyan/10 text-cyan",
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
                  "rounded-lg border px-3 py-1.5 text-xs transition-colors",
                  status === value
                    ? "border-cyan/50 bg-cyan/10 text-cyan"
                    : "border-line/25 text-muted hover:border-cyan/40 hover:text-cyan",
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
          <div className="px-5 py-16 text-center text-sm text-muted">
            没有符合条件的文章。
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
                          "rounded-full border px-2 py-0.5 text-[11px]",
                          scheduled
                            ? "border-violet/40 bg-violet/5 text-violet"
                            : post.status === PostStatus.PUBLISHED
                              ? "border-cyan/40 bg-cyan/5 text-cyan"
                              : "border-pink/40 bg-pink/5 text-pink",
                        )}
                      >
                        {scheduled ? "定时发布" : post.status === PostStatus.PUBLISHED ? "已发布" : "草稿"}
                      </span>
                      {post.category && (
                        <span className="text-[11px] text-violet/80">{post.category.name}</span>
                      )}
                      <span className="text-[11px] text-muted/80">/ {post.slug}</span>
                    </div>
                    <p className="mt-1.5 truncate text-sm font-medium text-fg">{post.title}</p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      更新于 {formatDateTime(post.updatedAt)}
                      {post.publishedAt ? ` · 发布于 ${formatDateTime(post.publishedAt)}` : ""}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <Link
                      href={`/admin/posts/${post.id}/edit`}
                      className="rounded-lg border border-line/30 px-3 py-1.5 text-[11px] text-muted transition-colors hover:border-cyan/40 hover:text-cyan"
                    >
                      编辑
                    </Link>

                    <form action={togglePostStatusAction}>
                      <input type="hidden" name="id" value={post.id} />
                      <button
                        type="submit"
                        className="rounded-lg border border-line/30 px-3 py-1.5 text-[11px] text-muted transition-colors hover:border-violet/50 hover:text-violet"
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
                        className="rounded-lg border border-pink/30 px-3 py-1.5 text-[11px] text-pink/80 transition-colors hover:bg-pink/10"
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
