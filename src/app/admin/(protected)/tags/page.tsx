import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { createTagAction, deleteTagAction, updateTagAction } from "@/lib/actions/tags";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = { title: "标签管理" };

type SearchParams = Promise<{ error?: string; ok?: string }>;

export default async function AdminTagsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const tags = await prisma.tag.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true } } },
  });

  return (
    <div className="space-y-6">
      <header className="border-b border-line/30 pb-4">
        <p className="eyebrow text-cyan">TAGS / MANAGER</p>
        <h1 className="mt-1 font-display text-2xl text-fg">标签管理</h1>
        <p className="mt-1 font-mono text-[10px] text-muted">
          TOTAL {String(tags.length).padStart(2, "0")}
        </p>
      </header>

      {sp.error && (
        <div className="border border-cyan/60 bg-cyan/10 px-4 py-3 font-mono text-[11px] text-cyan">
          {sp.error}
        </div>
      )}
      {sp.ok && (
        <div className="border border-line/40 bg-panel px-4 py-3 font-mono text-[11px] text-fg">
          操作成功。
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <form action={createTagAction} className="panel h-fit space-y-3 p-5">
          <p className="font-display text-sm text-fg">新建标签</p>
          <div>
            <label htmlFor="new-tag-name" className="label">
              名称 <span className="text-pink">*</span>
            </label>
            <input
              id="new-tag-name"
              name="name"
              required
              maxLength={30}
              placeholder="例如：React"
              className="field"
            />
          </div>
          <div>
            <label htmlFor="new-tag-slug" className="label">
              Slug（可选）
            </label>
            <input id="new-tag-slug" name="slug" placeholder="react" className="field !text-xs" />
          </div>
          <button type="submit" className="btn-primary w-full text-xs">
            创建标签
          </button>
          <p className="font-mono text-[10px] leading-relaxed text-muted/80">
            标签可灵活使用，一篇文章可以同时拥有多个标签。
          </p>
        </form>

        <div className="panel overflow-hidden">
          {tags.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan">EMPTY INDEX</p>
              <p className="mt-3 text-sm text-muted">还没有标签。</p>
            </div>
          ) : (
            <ul className="divide-y divide-line/10">
              {tags.map((tag) => (
                <li key={tag.id} className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-fg">
                      <span className="font-mono text-cyan/60">#</span>
                      {tag.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-muted">
                      /{tag.slug} · {tag._count.posts} 篇文章
                    </p>
                  </div>

                  <details className="w-full sm:w-auto">
                    <summary className="cursor-pointer list-none border border-line/30 bg-panel px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-fg transition-colors hover:border-cyan hover:text-cyan">
                      编辑
                    </summary>
                    <form action={updateTagAction} className="mt-3 flex flex-wrap items-end gap-2">
                      <input type="hidden" name="id" value={tag.id} />
                      <input
                        name="name"
                        defaultValue={tag.name}
                        required
                        aria-label="标签名称"
                        className="field !w-32 !py-1.5 !text-xs"
                      />
                      <input
                        name="slug"
                        defaultValue={tag.slug}
                        aria-label="标签 slug"
                        className="field !w-32 !py-1.5 !text-xs"
                      />
                      <button type="submit" className="btn-primary !px-3 !py-1.5 text-[10px]">
                        保存
                      </button>
                    </form>
                  </details>

                  <ConfirmSubmit
                    action={deleteTagAction}
                    fields={{ id: tag.id }}
                    confirmText={`确定删除标签「${tag.name}」吗？文章本身不会被删除。`}
                  >
                    <button
                      type="submit"
                      className="border border-cyan/50 bg-panel px-2.5 py-1 font-mono text-[9px] text-cyan transition-colors hover:bg-cyan hover:text-bg-soft"
                    >
                      删除
                    </button>
                  </ConfirmSubmit>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
