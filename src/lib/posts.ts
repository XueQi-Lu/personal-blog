import { Prisma, PostStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { clampPage } from "@/lib/utils";

export const PAGE_SIZE = 6;

export const postInclude = {
  category: true,
  tags: { include: { tag: true } },
} satisfies Prisma.PostInclude;

export type PostWithRelations = Prisma.PostGetPayload<{ include: typeof postInclude }>;

export type PostQuery = {
  page?: number;
  pageSize?: number;
  q?: string;
  category?: string;
  tag?: string;
};

/** A published post is visible when its publish time is due (or unset). */
export function visibleWhere(): Prisma.PostWhereInput {
  const now = new Date();
  return {
    status: PostStatus.PUBLISHED,
    OR: [{ publishedAt: null }, { publishedAt: { lte: now } }],
  };
}

export async function listPublishedPosts(query: PostQuery = {}) {
  const requestedPage = Math.max(1, query.page ?? 1);
  const pageSize = Math.max(1, query.pageSize ?? PAGE_SIZE);

  const and: Prisma.PostWhereInput[] = [visibleWhere()];
  if (query.q?.trim()) {
    const q = query.q.trim();
    and.push({
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { excerpt: { contains: q, mode: "insensitive" } },
        { content: { contains: q, mode: "insensitive" } },
      ],
    });
  }
  if (query.category) and.push({ category: { slug: query.category } });
  if (query.tag) and.push({ tags: { some: { tag: { slug: query.tag } } } });

  const where: Prisma.PostWhereInput = { AND: and };

  const total = await prisma.post.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = clampPage(requestedPage, totalPages);

  const posts = await prisma.post.findMany({
    where,
    include: postInclude,
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  return { posts, total, page, pageSize, totalPages };
}

export async function getLatestPosts(take = 6) {
  return prisma.post.findMany({
    where: visibleWhere(),
    include: postInclude,
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    take,
  });
}

export async function getPostBySlug(slug: string) {
  return prisma.post.findFirst({
    where: { AND: [{ slug }, visibleWhere()] },
    include: postInclude,
  });
}

export async function getAdjacentPosts(post: PostWithRelations) {
  const publishedAt = post.publishedAt ?? post.createdAt;
  const [prev, next] = await Promise.all([
    prisma.post.findFirst({
      where: {
        AND: [
          visibleWhere(),
          { id: { not: post.id } },
          { OR: [{ publishedAt: { lt: publishedAt } }, { publishedAt: null, createdAt: { lt: publishedAt } }] },
        ],
      },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      select: { title: true, slug: true },
    }),
    prisma.post.findFirst({
      where: {
        AND: [
          visibleWhere(),
          { id: { not: post.id } },
          { OR: [{ publishedAt: { gt: publishedAt } }, { publishedAt: null, createdAt: { gt: publishedAt } }] },
        ],
      },
      orderBy: [{ publishedAt: "asc" }, { createdAt: "asc" }],
      select: { title: true, slug: true },
    }),
  ]);
  return { prev, next };
}

export async function getCategoriesWithCounts() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { posts: { where: visibleWhere() } } },
    },
  });
  return categories;
}

export async function getTagsWithCounts() {
  const tags = await prisma.tag.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { posts: { where: { post: visibleWhere() } } } },
    },
  });
  return tags;
}

export async function getStats() {
  const [posts, drafts, categories, tags] = await Promise.all([
    prisma.post.count({ where: visibleWhere() }),
    prisma.post.count({ where: { status: PostStatus.DRAFT } }),
    prisma.category.count(),
    prisma.tag.count(),
  ]);
  return { posts, drafts, categories, tags };
}
