import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import {
  createCategoryAction,
  deleteCategoryAction,
  updateCategoryAction,
} from "@/lib/actions/categories";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = { title: "分类管理" };

type SearchParams = Promise<{ error?: string; ok?: string }>;

export default async function AdminCategoriesPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true } } },
  });

  return (
    <div className="space-y-6">
      <header className="border-b border-line/30 pb-4">
        <p className="eyebrow text-cyan">TOPICS / MANAGER</p>
        <h1 className="mt-1 font-display text-2xl text-fg">分类管理</h1>
        <p className="mt-1 font-mono text-[10px] text-muted">
          TOTAL {String(categories.length).padStart(2, "0")}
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
        <form action={createCategoryAction} className="panel h-fit space-y-3 p-5">
          <p className="font-display text-sm text-fg">新建分类</p>
          <div>
            <label htmlFor="new-name" className="label">
              名称 <span className="text-pink">*</span>
            </label>
            <input id="new-name" name="name" required maxLength={40} placeholder="例如：前端开发" className="field" />
          </div>
          <div>
            <label htmlFor="new-slug" className="label">
              Slug（可选）
            </label>
            <input id="new-slug" name="slug" placeholder="frontend" className="field !text-xs" />
          </div>
          <div>
            <label htmlFor="new-desc" className="label">
              描述（可选）
            </label>
            <textarea id="new-desc" name="description" rows={2} className="field resize-none" />
          </div>
          <button type="submit" className="btn-primary w-full text-xs">
            创建分类
          </button>
        </form>

        <div className="panel overflow-hidden">
          {categories.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan">EMPTY INDEX</p>
              <p className="mt-3 text-sm text-muted">还没有分类。</p>
            </div>
          ) : (
            <ul className="divide-y divide-line/10">
              {categories.map((cat) => (
                <li key={cat.id} className="px-4 py-3.5 sm:px-5">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-fg">{cat.name}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-muted">
                          /{cat.slug} · {cat._count.posts} 篇文章
                        </p>
                      </div>
                      <span className="shrink-0 border border-line/30 bg-panel px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-fg transition-colors group-open:border-cyan/60 group-open:text-cyan">
                        编辑 / 删除
                      </span>
                    </summary>

                    <div className="mt-4 grid gap-4 border border-line/25 bg-bg-soft/60 p-4 md:grid-cols-[1fr_1fr_auto]">
                      <form action={updateCategoryAction} className="contents">
                        <input type="hidden" name="id" value={cat.id} />
                        <div>
                          <label className="label" htmlFor={`name-${cat.id}`}>
                            名称
                          </label>
                          <input
                            id={`name-${cat.id}`}
                            name="name"
                            defaultValue={cat.name}
                            required
                            className="field"
                          />
                        </div>
                        <div>
                          <label className="label" htmlFor={`slug-${cat.id}`}>
                            Slug
                          </label>
                          <input
                            id={`slug-${cat.id}`}
                            name="slug"
                            defaultValue={cat.slug}
                            className="field !text-xs"
                          />
                          <input
                            type="text"
                            name="description"
                            defaultValue={cat.description ?? ""}
                            placeholder="描述（可选）"
                            className="field mt-2 !text-xs"
                          />
                        </div>
                        <div className="flex items-end">
                          <button type="submit" className="btn-primary !py-2 text-xs">
                            保存
                          </button>
                        </div>
                      </form>

                      <div className="md:col-span-3 md:justify-self-end">
                        <ConfirmSubmit
                          action={deleteCategoryAction}
                          fields={{ id: cat.id }}
                          confirmText={`确定删除分类「${cat.name}」吗？该分类下的文章会变成「未分类」，不会被删除。`}
                        >
                          <button type="submit" className="btn-danger !py-2 text-xs">
                            删除分类
                          </button>
                        </ConfirmSubmit>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
