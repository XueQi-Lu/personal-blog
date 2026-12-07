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
      <header>
        <p className="font-jp text-[11px] tracking-[0.4em] text-violet/60">タグ管理</p>
        <h1 className="mt-1 font-jp text-2xl font-bold text-fg">标签管理</h1>
        <p className="mt-1 text-xs text-muted">共 {tags.length} 个标签</p>
      </header>

      {sp.error && (
        <div className="rounded-xl border border-pink/40 bg-pink/10 px-4 py-3 text-sm text-pink">
          {sp.error}
        </div>
      )}
      {sp.ok && (
        <div className="rounded-xl border border-cyan/40 bg-cyan/10 px-4 py-3 text-sm text-cyan">
          操作成功。
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <form action={createTagAction} className="panel h-fit space-y-3 p-5">
          <p className="font-jp text-sm font-bold text-fg">新建标签</p>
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
            <input id="new-tag-slug" name="slug" placeholder="react" className="field font-mono !text-xs" />
          </div>
          <button type="submit" className="btn-primary w-full text-xs">
            创建标签
          </button>
          <p className="text-[11px] leading-relaxed text-muted/80">
            标签可灵活使用，一篇文章可以同时拥有多个标签。
          </p>
        </form>

        <div className="panel overflow-hidden">
          {tags.length === 0 ? (
            <div className="px-5 py-16 text-center text-sm text-muted">还没有标签。</div>
          ) : (
            <ul className="divide-y divide-line/10">
              {tags.map((tag) => (
                <li key={tag.id} className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-fg">
                      <span className="text-violet/50">#</span>
                      {tag.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      /{tag.slug} · {tag._count.posts} 篇文章
                    </p>
                  </div>

                  <details className="w-full sm:w-auto">
                    <summary className="cursor-pointer list-none rounded-lg border border-line/30 px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-cyan/40 hover:text-cyan">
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
                        className="field !w-32 !py-1.5 font-mono !text-xs"
                      />
                      <button type="submit" className="btn-primary !px-3 !py-1.5 text-[11px]">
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
                      className="rounded-lg border border-pink/30 px-2.5 py-1 text-[11px] text-pink/80 transition-colors hover:bg-pink/10"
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
