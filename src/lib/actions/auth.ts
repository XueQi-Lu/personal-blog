"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import {
  clearSessionCookie,
  safeEqualStrings,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { ConfigError, getAuthConfig } from "@/lib/env";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  getClientIp,
  loginRateLimitKey,
  recordLoginFailure,
} from "@/lib/rate-limit";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loginAction(
  _prevState: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "请输入邮箱和密码。" };
  }

  let config: ReturnType<typeof getAuthConfig>;
  try {
    config = getAuthConfig();
  } catch (error) {
    return {
      error: error instanceof ConfigError ? error.message : "服务端配置异常，请联系站点管理员。",
    };
  }

  const requestHeaders = await headers();
  const rateKey = loginRateLimitKey(getClientIp(requestHeaders), email);
  const gate = checkLoginRateLimit(rateKey);
  if (!gate.allowed) {
    return {
      error: `尝试次数过多，请在 ${Math.ceil(gate.retryAfterSeconds / 60)} 分钟后再试。`,
    };
  }

  const emailOk = safeEqualStrings(email.toLowerCase(), config.adminEmail.toLowerCase());
  const passwordOk = await verifyPassword(password, config.adminHash);

  if (!emailOk || !passwordOk) {
    const delay = recordLoginFailure(rateKey);
    await sleep(delay);
    return { error: "邮箱或密码不正确。" };
  }

  clearLoginRateLimit(rateKey);
  await setSessionCookie(config.adminEmail);
  redirect("/admin");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/admin/login");
}
