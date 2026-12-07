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
        <h1 className="font-brush text-[2rem] leading-none text-fg sm:text-[2.3rem]">分类管理</h1>
        <p className="hand mt-2 text-[17px] text-muted">
          topics · 共 {String(categories.length).padStart(2, "0")} 类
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
        <form action={createCategoryAction} className="card relative h-fit space-y-3.5 p-5">
          <span
            aria-hidden
            className="tape absolute -right-3 -top-2 h-4 w-[56px] rotate-[12deg] opacity-80"
          />
          <p className="font-brush text-[1.15rem] text-fg">新建分类</p>
          <div>
            <label htmlFor="new-name" className="label">
              名称 <span className="text-accent">*</span>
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
          <button type="submit" className="btn-primary w-full">
            创建分类
          </button>
        </form>

        <div className="card overflow-hidden">
          {categories.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <p className="hand text-[20px] text-accent">还没有分类</p>
              <p className="mt-2 text-sm text-muted">左边新建一个，文章就有地方住了。</p>
            </div>
          ) : (
            <ul className="divide-y divide-line/10">
              {categories.map((cat) => (
                <li key={cat.id} className="px-4 py-3.5 sm:px-5">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-brush text-[18px] text-fg">{cat.name}</p>
                        <p className="mt-0.5 text-[12px] text-muted">
                          /{cat.slug} · {cat._count.posts} 篇文章
                        </p>
                      </div>
                      <span className="pill shrink-0 group-open:!bg-accent group-open:!text-[#fdfbf6]">
                        编辑 / 删除
                      </span>
                    </summary>

                    <div className="mt-4 grid gap-4 rounded-[12px_5px_14px_6px] border border-dashed border-line/25 bg-bg-soft/70 p-4 md:grid-cols-[1fr_1fr_auto]">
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
                          <button type="submit" className="btn-primary">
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
                          <button type="submit" className="btn-danger">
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
