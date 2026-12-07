"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireSessionForAction } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function field(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function updateSiteSettingsAction(formData: FormData) {
  await requireSessionForAction();

  const siteName = field(formData, "siteName");
  if (!siteName) {
    redirect("/admin/settings?error=" + encodeURIComponent("站名不能为空。"));
  }

  const data = {
    siteName,
    siteNameEn: field(formData, "siteNameEn") || "YUKI NO MA",
    tagline: field(formData, "tagline"),
    description: field(formData, "description"),
    avatarUrl: field(formData, "avatarUrl"),
    heroImage: field(formData, "heroImage"),
    githubUrl: field(formData, "githubUrl"),
    twitterUrl: field(formData, "twitterUrl"),
    email: field(formData, "email"),
  };

  try {
    await prisma.siteSetting.upsert({
      where: { id: "site" },
      create: { id: "site", ...data },
      update: data,
    });
  } catch (error) {
    console.error("[updateSiteSettingsAction]", error);
    redirect("/admin/settings?error=" + encodeURIComponent("保存失败，请稍后重试。"));
  }

  revalidatePath("/", "layout");
  redirect("/admin/settings?ok=1");
}
