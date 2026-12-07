import { notFound } from "next/navigation";

import { PostEditor, type EditorPost } from "@/components/admin/PostEditor";
import { prisma } from "@/lib/prisma";
import { toDatetimeLocal } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = { title: "编辑文章" };

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [post, categories, tags] = await Promise.all([
    prisma.post.findUnique({ where: { id }, include: { tags: true } }),
    prisma.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.tag.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);

  if (!post) notFound();

  const editorPost: EditorPost = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    coverImage: post.coverImage,
    status: post.status,
    publishedAtLocal: toDatetimeLocal(post.publishedAt),
    categoryId: post.categoryId,
    tagIds: post.tags.map((t) => t.tagId),
  };

  return <PostEditor post={editorPost} categories={categories} tags={tags} />;
}
