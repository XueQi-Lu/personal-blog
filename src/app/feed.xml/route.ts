import { getLatestPosts, type PostWithRelations } from "@/lib/posts";
import { getSite } from "@/lib/site";
import { absoluteUrl } from "@/lib/site-url";

// 与 sitemap.ts / robots.ts 一致：文章随时发布，动态生成；
// 响应头再给 CDN / 阅读器一层小时级缓存，避免每次订阅都打数据库。
export const dynamic = "force-dynamic";

const MAX_ITEMS = 20;

/** 转义 XML 文本，并剔除 XML 1.0 不允许的控制字符（粘贴进文章的零宽/控制符会让整个 feed 解析失败）。 */
function escapeXml(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** 摘要优先用 excerpt；没有就从正文粗剥 Markdown 后截断。 */
function describe(post: PostWithRelations): string {
  if (post.excerpt?.trim()) return post.excerpt.trim();
  const plain = post.content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*`~_-]{1,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > 200 ? `${plain.slice(0, 200)}…` : plain;
}

function renderItem(post: PostWithRelations): string {
  const link = absoluteUrl(`/posts/${encodeURIComponent(post.slug)}`);
  const pubDate = (post.publishedAt ?? post.createdAt).toUTCString();
  const categories = [
    ...(post.category ? [post.category.name] : []),
    ...post.tags.map(({ tag }: PostWithRelations["tags"][number]) => tag.name),
  ];

  return [
    "    <item>",
    `      <title>${escapeXml(post.title)}</title>`,
    `      <link>${escapeXml(link)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
    `      <pubDate>${pubDate}</pubDate>`,
    `      <description>${escapeXml(describe(post))}</description>`,
    ...categories.map((name) => `      <category>${escapeXml(name)}</category>`),
    "    </item>",
  ].join("\n");
}

export async function GET() {
  const site = await getSite();

  let posts: PostWithRelations[] = [];
  try {
    posts = await getLatestPosts(MAX_ITEMS);
  } catch (error) {
    // 与 sitemap 一致：数据库不可达时仍输出合法的空频道，而不是 500。
    console.error("[feed] 无法读取文章列表，仅输出空频道。", error);
  }

  const channelLink = absoluteUrl("/");
  const selfLink = absoluteUrl("/feed.xml");
  const lastBuildDate = (
    posts[0]?.publishedAt ??
    posts[0]?.createdAt ??
    new Date()
  ).toUTCString();

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
    "  <channel>",
    `    <title>${escapeXml(`${site.siteName} · ${site.siteNameEn}`)}</title>`,
    `    <link>${escapeXml(channelLink)}</link>`,
    `    <description>${escapeXml(site.description || site.tagline)}</description>`,
    "    <language>zh-CN</language>",
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(selfLink)}" rel="self" type="application/rss+xml" />`,
    ...posts.map(renderItem),
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
