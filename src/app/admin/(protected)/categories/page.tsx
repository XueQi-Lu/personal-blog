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
      <header>
        <p className="font-jp text-[11px] tracking-[0.4em] text-cyan/60">カテゴリ管理</p>
        <h1 className="mt-1 font-jp text-2xl font-bold text-fg">分类管理</h1>
        <p className="mt-1 text-xs text-muted">共 {categories.length} 个分类</p>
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
        <form action={createCategoryAction} className="panel h-fit space-y-3 p-5">
          <p className="font-jp text-sm font-bold text-fg">新建分类</p>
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
            <input id="new-slug" name="slug" placeholder="frontend" className="field font-mono !text-xs" />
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
            <div className="px-5 py-16 text-center text-sm text-muted">还没有分类。</div>
          ) : (
            <ul className="divide-y divide-line/10">
              {categories.map((cat) => (
                <li key={cat.id} className="px-4 py-3.5 sm:px-5">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-fg">{cat.name}</p>
                        <p className="mt-0.5 text-[11px] text-muted">
                          /{cat.slug} · {cat._count.posts} 篇文章
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg border border-line/30 px-2.5 py-1 text-[11px] text-muted transition-colors group-open:border-cyan/40 group-open:text-cyan">
                        编辑 / 删除
                      </span>
                    </summary>

                    <div className="mt-4 grid gap-4 rounded-xl border border-line/20 bg-bg/40 p-4 md:grid-cols-[1fr_1fr_auto]">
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
                            className="field font-mono !text-xs"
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
