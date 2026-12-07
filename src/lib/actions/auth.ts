"use server";

import { redirect } from "next/navigation";

import {
  clearSessionCookie,
  safeEqualStrings,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";

export async function loginAction(
  _prevState: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "请输入邮箱和密码。" };
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !adminHash || !process.env.AUTH_SECRET) {
    return {
      error: "服务端尚未配置管理员账号（ADMIN_EMAIL / ADMIN_PASSWORD_HASH / AUTH_SECRET）。",
    };
  }

  const emailOk = safeEqualStrings(email.toLowerCase(), adminEmail.toLowerCase());
  const passwordOk = verifyPassword(password, adminHash);

  if (!emailOk || !passwordOk) {
    return { error: "邮箱或密码不正确。" };
  }

  await setSessionCookie(adminEmail);
  redirect("/admin");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/admin/login");
}
