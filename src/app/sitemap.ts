import type { MetadataRoute } from "next";

import { prisma } from "@/lib/prisma";
import { visibleWhere } from "@/lib/posts";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  if (!base) return [];

  const staticEntries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/posts"), changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/categories"), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/tags"), changeFrequency: "weekly", priority: 0.5 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.4 },
  ];

  try {
    const [posts, categories, tags] = await Promise.all([
      prisma.post.findMany({
        where: visibleWhere(),
        select: { slug: true, updatedAt: true },
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      }),
      prisma.category.findMany({ select: { slug: true } }),
      prisma.tag.findMany({ select: { slug: true } }),
    ]);

    return [
      ...staticEntries,
      ...posts.map((post) => ({
        url: absoluteUrl(`/posts/${encodeURIComponent(post.slug)}`),
        lastModified: post.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
      ...categories.map((category) => ({
        url: absoluteUrl(`/categories/${encodeURIComponent(category.slug)}`),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
      ...tags.map((tag) => ({
        url: absoluteUrl(`/tags/${encodeURIComponent(tag.slug)}`),
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ];
  } catch (error) {
    console.error("[sitemap] 无法读取文章列表，仅输出静态页面。", error);
    return staticEntries;
  }
}
