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
        <h1 className="font-brush text-[2rem] leading-none text-fg sm:text-[2.3rem]">标签管理</h1>
        <p className="hand mt-2 text-[17px] text-muted">
          stickers · 共 {String(tags.length).padStart(2, "0")} 张贴纸
        </p>
      </header>

      {sp.error && (
        <div className="note !border-accent/30 !bg-accent/10 px-4 py-3 text-[13px] text-accent">
          {sp.error}
        </div>
      )}
      {sp.ok && (
        <div className="note -rotate-[0.4deg] px-4 py-3 text-[13px] text-fg">操作成功。</div>
      )}

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <form action={createTagAction} className="card relative h-fit space-y-3.5 p-5">
          <span
            aria-hidden
            className="tape tape-blue absolute -left-3 -top-2 h-4 w-[56px] rotate-[-12deg] opacity-85"
          />
          <p className="font-brush text-[1.15rem] text-fg">新建标签</p>
          <div>
            <label htmlFor="new-tag-name" className="label">
              名称 <span className="text-accent">*</span>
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
          <button type="submit" className="btn-primary w-full">
            创建标签
          </button>
          <p className="text-[12px] leading-[1.9] text-muted">
            标签可灵活使用，一篇文章可以同时贴上好几张。
          </p>
        </form>

        <div className="card overflow-hidden">
          {tags.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <p className="hand text-[20px] text-accent">还没有标签</p>
              <p className="mt-2 text-sm text-muted">左边新建第一张贴纸。</p>
            </div>
          ) : (
            <ul className="divide-y divide-line/10">
              {tags.map((tag) => (
                <li key={tag.id} className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-brush text-[17px] text-fg">
                      <span className="text-accent">#</span>
                      {tag.name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted">
                      /{tag.slug} · {tag._count.posts} 篇文章
                    </p>
                  </div>

                  <details className="w-full sm:w-auto">
                    <summary className="pill cursor-pointer list-none">编辑</summary>
                    <form action={updateTagAction} className="mt-3 flex flex-wrap items-end gap-2">
                      <input type="hidden" name="id" value={tag.id} />
                      <input
                        name="name"
                        defaultValue={tag.name}
                        required
                        aria-label="标签名称"
                        className="field !w-32 !py-1.5 !text-[13px]"
                      />
                      <input
                        name="slug"
                        defaultValue={tag.slug}
                        aria-label="标签 slug"
                        className="field !w-32 !py-1.5 !text-[13px]"
                      />
                      <button type="submit" className="btn-primary">
                        保存
                      </button>
                    </form>
                  </details>

                  <ConfirmSubmit
                    action={deleteTagAction}
                    fields={{ id: tag.id }}
                    confirmText={`确定删除标签「${tag.name}」吗？文章本身不会被删除。`}
                  >
                    <button type="submit" className="btn-danger !px-3 !py-1.5 text-[12.5px]">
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
