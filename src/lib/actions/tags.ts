"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireSessionForAction } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

function backWith(error?: string, ok?: string) {
  const params = new URLSearchParams();
  if (error) params.set("error", error);
  if (ok) params.set("ok", ok);
  const qs = params.toString();
  redirect(qs ? `/admin/tags?${qs}` : "/admin/tags");
}

export async function createTagAction(formData: FormData) {
  await requireSessionForAction();

  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();

  if (!name) backWith("标签名称不能为空。");
  if (name.length > 30) backWith("标签名称不能超过 30 个字符。");

  try {
    await prisma.tag.create({
      data: { name, slug: slugify(slugInput || name) || `tag-${Date.now().toString(36)}` },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      backWith("标签名称或别名已存在。");
    }
    console.error("[createTagAction]", error);
    backWith("创建失败，请稍后重试。");
  }

  revalidatePath("/");
  revalidatePath("/tags");
  backWith(undefined, "created");
}

export async function updateTagAction(formData: FormData) {
  await requireSessionForAction();

  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();

  if (!id) backWith("缺少标签 ID。");
  if (!name) backWith("标签名称不能为空。");

  try {
    await prisma.tag.update({
      where: { id },
      data: { name, slug: slugify(slugInput || name) },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      backWith("标签名称或别名已被占用。");
    }
    console.error("[updateTagAction]", error);
    backWith("更新失败，请稍后重试。");
  }

  revalidatePath("/");
  revalidatePath("/tags");
  backWith(undefined, "updated");
}

export async function deleteTagAction(formData: FormData) {
  await requireSessionForAction();

  const id = String(formData.get("id") ?? "");
  if (!id) backWith("缺少标签 ID。");

  try {
    await prisma.tag.delete({ where: { id } });
  } catch (error) {
    console.error("[deleteTagAction]", error);
    backWith("删除失败，请稍后重试。");
  }

  revalidatePath("/");
  revalidatePath("/tags");
  backWith(undefined, "deleted");
}
