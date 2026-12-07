import { ImageUploader } from "@/components/admin/ImageUploader";
import { updateSiteSettingsAction } from "@/lib/actions/settings";
import { prisma } from "@/lib/prisma";
import { DEFAULT_SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = { title: "站点设置" };

type SearchParams = Promise<{ error?: string; ok?: string }>;

export default async function AdminSettingsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const row = await prisma.siteSetting.findUnique({ where: { id: "site" } });
  const site = {
    siteName: row?.siteName ?? DEFAULT_SITE.siteName,
    siteNameEn: row?.siteNameEn ?? DEFAULT_SITE.siteNameEn,
    tagline: row?.tagline ?? DEFAULT_SITE.tagline,
    description: row?.description ?? DEFAULT_SITE.description,
    avatarUrl: row?.avatarUrl ?? "",
    heroImage: row?.heroImage ?? "",
    githubUrl: row?.githubUrl ?? "",
    twitterUrl: row?.twitterUrl ?? "",
    email: row?.email ?? "",
  };

  return (
    <div className="space-y-6">
      <header className="border-b border-line/30 pb-4">
        <p className="eyebrow text-cyan">CONFIG / SITE</p>
        <h1 className="mt-1 font-display text-2xl text-fg">站点设置</h1>
        <p className="mt-1 font-mono text-[10px] text-muted">
          这些信息会出现在首页 Hero、页脚与关于页。
        </p>
      </header>

      {sp.error && (
        <div className="border border-cyan/60 bg-cyan/10 px-4 py-3 font-mono text-[11px] text-cyan">
          {sp.error}
        </div>
      )}
      {sp.ok && (
        <div className="border border-line/40 bg-panel px-4 py-3 font-mono text-[11px] text-fg">
          设置已保存。
        </div>
      )}

      <form action={updateSiteSettingsAction} className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="panel space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="siteName" className="label">
                站名 <span className="text-pink">*</span>
              </label>
              <input id="siteName" name="siteName" defaultValue={site.siteName} required className="field" />
            </div>
            <div>
              <label htmlFor="siteNameEn" className="label">
                英文站名
              </label>
              <input id="siteNameEn" name="siteNameEn" defaultValue={site.siteNameEn} className="field !text-xs" />
            </div>
          </div>

          <div>
            <label htmlFor="tagline" className="label">
              一句话简介
            </label>
            <input id="tagline" name="tagline" defaultValue={site.tagline} className="field" />
          </div>

          <div>
            <label htmlFor="description" className="label">
              详细简介
            </label>
            <textarea id="description" name="description" defaultValue={site.description} rows={4} className="field resize-y" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="githubUrl" className="label">
                GitHub 链接
              </label>
              <input id="githubUrl" name="githubUrl" defaultValue={site.githubUrl} placeholder="https://github.com/…" className="field !text-xs" />
            </div>
            <div>
              <label htmlFor="twitterUrl" className="label">
                Twitter / X 链接
              </label>
              <input id="twitterUrl" name="twitterUrl" defaultValue={site.twitterUrl} placeholder="https://x.com/…" className="field !text-xs" />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="label">
              联系邮箱
            </label>
            <input id="email" name="email" type="email" defaultValue={site.email} placeholder="hello@example.com" className="field !text-xs" />
          </div>
        </div>

        <aside className="space-y-5">
          <div className="panel space-y-4 p-5">
            <ImageUploader name="avatarUrl" defaultValue={site.avatarUrl} label="头像 / Avatar" hint="首页与关于页" />
            <ImageUploader name="heroImage" defaultValue={site.heroImage} label="Hero 插画（可选）" hint="留空则不显示" />
          </div>
          <div className="panel p-5">
            <button type="submit" className="btn-primary w-full text-xs">
              保存设置
            </button>
            <p className="mt-3 font-mono text-[10px] leading-relaxed text-muted/80">
              修改会立即影响前台页面。图片上传需要配置 BLOB_READ_WRITE_TOKEN，否则请填写图片外链。
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
