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
  redirect(qs ? `/admin/categories?${qs}` : "/admin/categories");
}

export async function createCategoryAction(formData: FormData) {
  await requireSessionForAction();

  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim() || null;
  const slugInput = String(formData.get("slug") ?? "").trim();

  if (!name) backWith("分类名称不能为空。");
  if (name.length > 40) backWith("分类名称不能超过 40 个字符。");

  try {
    await prisma.category.create({
      data: { name, slug: slugify(slugInput || name) || `cat-${Date.now().toString(36)}`, description },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      backWith("分类名称或别名已存在。");
    }
    console.error("[createCategoryAction]", error);
    backWith("创建失败，请稍后重试。");
  }

  revalidatePath("/");
  revalidatePath("/categories");
  backWith(undefined, "created");
}

export async function updateCategoryAction(formData: FormData) {
  await requireSessionForAction();

  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim() || null;
  const slugInput = String(formData.get("slug") ?? "").trim();

  if (!id) backWith("缺少分类 ID。");
  if (!name) backWith("分类名称不能为空。");

  try {
    await prisma.category.update({
      where: { id },
      data: { name, slug: slugify(slugInput || name), description },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      backWith("分类名称或别名已被占用。");
    }
    console.error("[updateCategoryAction]", error);
    backWith("更新失败，请稍后重试。");
  }

  revalidatePath("/");
  revalidatePath("/categories");
  backWith(undefined, "updated");
}

export async function deleteCategoryAction(formData: FormData) {
  await requireSessionForAction();

  const id = String(formData.get("id") ?? "");
  if (!id) backWith("缺少分类 ID。");

  try {
    await prisma.category.delete({ where: { id } });
  } catch (error) {
    console.error("[deleteCategoryAction]", error);
    backWith("删除失败，请稍后重试。");
  }

  revalidatePath("/");
  revalidatePath("/categories");
  backWith(undefined, "deleted");
}
