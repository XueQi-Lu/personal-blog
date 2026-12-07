import { prisma } from "@/lib/prisma";

export type SiteInfo = {
  siteName: string;
  siteNameEn: string;
  tagline: string;
  description: string;
  avatarUrl: string;
  heroImage: string;
  githubUrl: string;
  twitterUrl: string;
  email: string;
};

export const DEFAULT_SITE: SiteInfo = {
  siteName: "雪の間",
  siteNameEn: "YUKI NO MA",
  tagline: "在代码与生活之间，记录一些温柔的碎片。",
  description:
    "一个关于前端工程、独立开发与二次元文化的小小角落。偶尔写代码，偶尔看番。",
  avatarUrl: "/avatar.webp",
  heroImage: "/hero.webp",
  githubUrl: "https://github.com/XueQi-Lu",
  twitterUrl: "",
  email: "hello@example.com",
};

/** Site settings are optional: the site still renders with defaults if the DB
 *  is unreachable or the row was never seeded. */
export async function getSite(): Promise<SiteInfo> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { id: "site" } });
    if (!row) return DEFAULT_SITE;
    return {
      siteName: row.siteName || DEFAULT_SITE.siteName,
      siteNameEn: row.siteNameEn || DEFAULT_SITE.siteNameEn,
      tagline: row.tagline || DEFAULT_SITE.tagline,
      description: row.description || DEFAULT_SITE.description,
      avatarUrl: row.avatarUrl || DEFAULT_SITE.avatarUrl,
      heroImage: row.heroImage || DEFAULT_SITE.heroImage,
      githubUrl: row.githubUrl || "",
      twitterUrl: row.twitterUrl || "",
      email: row.email || "",
    };
  } catch {
    return DEFAULT_SITE;
  }
}
