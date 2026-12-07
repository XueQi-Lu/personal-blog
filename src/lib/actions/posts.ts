"use server";

import { PostStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireSessionForAction } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { estimateReadingTime, excerptFrom, parseShanghaiDatetimeLocal, slugify } from "@/lib/utils";

export type PostFormState = { error?: string } | null;

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

async function uniqueSlug(base: string, excludeId?: string) {
  const clean = slugify(base) || `post-${Date.now().toString(36)}`;
  let candidate = clean;
  let n = 1;
  // Slugs are short in practice; a small loop is enough to guarantee uniqueness.
  while (
    await prisma.post.findFirst({
      where: { slug: candidate, ...(excludeId ? { id: { not: excludeId } } : {}) },
      select: { id: true },
    })
  ) {
    n += 1;
    candidate = `${clean}-${n}`;
  }
  return candidate;
}

export async function savePostAction(
  _prevState: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  try {
    await requireSessionForAction();
  } catch (e) {
    return { error: e instanceof Error ? e.message : "未登录" };
  }

  const id = text(formData, "id");
  const title = text(formData, "title");
  const content = text(formData, "content");
  const rawSlug = text(formData, "slug");
  const excerptInput = text(formData, "excerpt");
  const coverImage = text(formData, "coverImage") || null;
  const categoryId = text(formData, "categoryId") || null;
  const statusValue = text(formData, "status") === "PUBLISHED" ? PostStatus.PUBLISHED : PostStatus.DRAFT;
  const publishedAtInput = text(formData, "publishedAt");
  const tagIds = formData.getAll("tagIds").map(String).filter(Boolean);

  if (!title) return { error: "标题不能为空。" };
  if (title.length > 160) return { error: "标题不能超过 160 个字符。" };
  if (!content) return { error: "正文不能为空。" };

  let publishedAt: Date | null = null;
  if (publishedAtInput) {
    const parsed = parseShanghaiDatetimeLocal(publishedAtInput);
    if (!parsed) return { error: "发布时间格式不正确（请按北京时间填写）。" };
    publishedAt = parsed;
  } else if (statusValue === PostStatus.PUBLISHED) {
    publishedAt = new Date();
  }

  const data = {
    title,
    excerpt: excerptInput || excerptFrom(content, 150),
    content,
    coverImage,
    status: statusValue,
    publishedAt,
    categoryId,
    readingTime: estimateReadingTime(content),
  };

  try {
    if (id) {
      const existing = await prisma.post.findUnique({ where: { id }, select: { slug: true } });
      if (!existing) return { error: "这篇文章不存在，可能已被删除。" };

      const slug =
        rawSlug && slugify(rawSlug) !== existing.slug
          ? await uniqueSlug(rawSlug, id)
          : existing.slug;

      await prisma.post.update({
        where: { id },
        data: {
          ...data,
          slug,
          tags: {
            deleteMany: {},
            create: tagIds.map((tagId) => ({ tagId })),
          },
        },
      });
    } else {
      const slug = await uniqueSlug(rawSlug || title);
      await prisma.post.create({
        data: {
          ...data,
          slug,
          tags: { create: tagIds.map((tagId) => ({ tagId })) },
        },
      });
    }
  } catch (error) {
    console.error("[savePostAction]", error);
    return { error: "保存失败，请检查分类/标签是否存在，或稍后重试。" };
  }

  revalidatePath("/");
  revalidatePath("/posts");
  redirect("/admin/posts?saved=1");
}

export async function deletePostAction(formData: FormData) {
  await requireSessionForAction();
  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/posts?error=" + encodeURIComponent("缺少文章 ID"));

  try {
    await prisma.post.delete({ where: { id } });
  } catch (error) {
    console.error("[deletePostAction]", error);
    redirect("/admin/posts?error=" + encodeURIComponent("删除失败，文章可能已不存在"));
  }

  revalidatePath("/");
  revalidatePath("/posts");
  redirect("/admin/posts?deleted=1");
}

export async function togglePostStatusAction(formData: FormData) {
  await requireSessionForAction();
  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/posts?error=" + encodeURIComponent("缺少文章 ID"));

  const post = await prisma.post.findUnique({
    where: { id },
    select: { status: true, publishedAt: true },
  });
  if (!post) redirect("/admin/posts?error=" + encodeURIComponent("文章不存在"));

  const publishing = post.status === PostStatus.DRAFT;
  await prisma.post.update({
    where: { id },
    data: {
      status: publishing ? PostStatus.PUBLISHED : PostStatus.DRAFT,
      publishedAt: publishing ? post.publishedAt ?? new Date() : post.publishedAt,
    },
  });

  revalidatePath("/");
  revalidatePath("/posts");
  redirect(`/admin/posts?${publishing ? "published" : "unpublished"}=1`);
}
