import Link from "next/link";
import { Prisma, PostStatus } from "@prisma/client";

import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { NoteDoodle } from "@/components/site/Doodles";
import { Pagination } from "@/components/site/Pagination";
import { SmartImage } from "@/components/site/SmartImage";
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
  const status =
    sp.status === "DRAFT" || sp.status === "PUBLISHED" || sp.status === "SCHEDULED"
      ? sp.status
      : "ALL";
  const requestedPage = parsePage(sp.page);

  const where: Prisma.PostWhereInput = {
    ...(status === "SCHEDULED"
      ? { status: PostStatus.PUBLISHED, publishedAt: { gt: new Date() } }
      : status !== "ALL"
        ? { status: status as PostStatus }
        : {}),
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
        <div className="min-w-0">
          <h1 className="font-brush text-[2rem] leading-none text-fg sm:text-[2.3rem]">
            文章管理
          </h1>
          <p className="hand mt-2 text-[17px] text-muted">
            notes · 共 {String(total).padStart(2, "0")} 篇
          </p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary">
          新建文章
        </Link>
      </header>

      {flash && (
        <div
          className={cn(
            "note relative px-4 py-3 text-[13px]",
            flash.tone === "error" ? "!bg-accent/12 !border-accent/30 text-accent" : "-rotate-[0.4deg]",
          )}
        >
          {flash.text}
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            ["ALL", "全部"],
            ["PUBLISHED", "已发布"],
            ["SCHEDULED", "定时"],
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
                  "pill",
                  status === value && "!border-transparent !bg-accent !text-[rgb(var(--c-bg-soft))]",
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
            className="field !w-56 !py-2 !text-[13px]"
          />
          <button type="submit" className="btn-ghost shrink-0">
            搜索
          </button>
        </form>
      </div>

      <div className="card overflow-hidden">
        {posts.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <p className="hand text-[20px] text-accent">没有符合条件的文章</p>
            <p className="mt-2 text-sm text-muted">换个关键词，或者清空筛选看看。</p>
          </div>
        ) : (
          <ul className="divide-y divide-line/10">
            {posts.map((post) => {
              const scheduled =
                post.status === PostStatus.PUBLISHED &&
                Boolean(post.publishedAt) &&
                post.publishedAt!.getTime() > Date.now();
              return (
                <li
                  key={post.id}
                  className="px-4 py-4 transition-colors hover:bg-bg-soft sm:px-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="relative block h-12 w-[72px] shrink-0 -rotate-1 overflow-hidden rounded-[3px] border-[3px] border-white bg-line/[0.06] shadow-sm dark:border-panel">
                      {post.coverImage ? (
                        <SmartImage
                          src={post.coverImage}
                          alt=""
                          sizes="72px"
                          className="photo-img h-full w-full object-cover"
                        />
                      ) : (
                        <span className="paper-grid-fine grid h-full w-full place-items-center">
                          <NoteDoodle className="h-3.5 w-3.5 text-azure" />
                        </span>
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "pill shrink-0",
                            scheduled
                              ? "!border-transparent !bg-[rgb(var(--c-line))] !text-[rgb(var(--c-bg-soft))]"
                              : post.status === PostStatus.PUBLISHED
                                ? "!border-transparent !bg-azure/30 !text-[rgb(var(--c-line))]"
                                : "pill-ink opacity-80",
                          )}
                        >
                          {scheduled
                            ? "定时发布"
                            : post.status === PostStatus.PUBLISHED
                              ? "已发布"
                              : "草稿"}
                        </span>
                        {post.category && (
                          <span className="font-brush text-[14px] text-accent">
                            {post.category.name}
                          </span>
                        )}
                        <span className="font-mono text-[11px] text-muted/80">/ {post.slug}</span>
                      </div>
                      <p className="mt-1.5 truncate font-brush text-[18px] text-fg">{post.title}</p>
                      <p className="mt-0.5 text-[12px] text-muted">
                        更新于 {formatDateTime(post.updatedAt)}
                        {post.publishedAt ? ` · 发布于 ${formatDateTime(post.publishedAt)}` : ""}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className="pill pill-ink !py-1.5"
                      >
                        编辑
                      </Link>

                      <form action={togglePostStatusAction}>
                        <input type="hidden" name="id" value={post.id} />
                        <button type="submit" className="pill !py-1.5">
                          {post.status === PostStatus.PUBLISHED ? "转草稿" : "发布"}
                        </button>
                      </form>

                      <ConfirmSubmit
                        action={deletePostAction}
                        fields={{ id: post.id }}
                        confirmText={`确定删除《${post.title}》吗？此操作不可撤销。`}
                      >
                        <button type="submit" className="btn-danger !px-3 !py-1.5 text-[12.5px]">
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
