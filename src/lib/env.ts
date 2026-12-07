import "server-only";

import { createHmac } from "node:crypto";

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

export type AuthConfig = {
  adminEmail: string;
  adminHash: string;
  authSecret: string;
  databaseUrl: string;
};

const DEFAULT_SECRET = "change-me-to-a-long-random-string";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HASH_RE = /^scrypt:[0-9a-f]{32}:[0-9a-f]{128}$/i;

function isRepeatedPattern(value: string) {
  for (let size = 1; size <= Math.floor(value.length / 2); size += 1) {
    if (value.length % size !== 0) continue;
    const part = value.slice(0, size);
    if (part.repeat(value.length / size) === value) return true;
  }
  return false;
}

function isWeakSecret(secret: string) {
  const normalized = secret.trim().toLowerCase();
  if (!normalized || normalized === DEFAULT_SECRET) return true;
  if (normalized.includes("change-me") || normalized.includes("changeme")) return true;
  if (normalized.includes("your-secret") || normalized.includes("example-secret")) return true;
  if (new Set(normalized).size < 12) return true;
  if (isRepeatedPattern(normalized)) return true;
  return false;
}

function validateDatabaseUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "postgresql:" || url.protocol === "postgres:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

/**
 * Validate every required server-side variable. Throws a ConfigError with a
 * human-readable message instead of letting the app fail with an opaque 500.
 */
export function assertServerEnv(): AuthConfig {
  const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
  const adminEmail = process.env.ADMIN_EMAIL?.trim() ?? "";
  const adminHash = process.env.ADMIN_PASSWORD_HASH?.trim() ?? "";
  const authSecret = process.env.AUTH_SECRET?.trim() ?? "";
  const problems: string[] = [];

  if (!databaseUrl) {
    problems.push("DATABASE_URL 未配置（需要 PostgreSQL 连接串）。");
  } else if (!validateDatabaseUrl(databaseUrl)) {
    problems.push("DATABASE_URL 格式不正确（应以 postgresql:// 或 postgres:// 开头）。");
  }

  if (!adminEmail) {
    problems.push("ADMIN_EMAIL 未配置。");
  } else if (!EMAIL_RE.test(adminEmail)) {
    problems.push("ADMIN_EMAIL 不是合法邮箱地址。");
  }

  if (!adminHash) {
    problems.push("ADMIN_PASSWORD_HASH 未配置。");
  } else if (!HASH_RE.test(adminHash)) {
    problems.push(
      "ADMIN_PASSWORD_HASH 格式不正确（应为 scrypt:<32 位 hex salt>:<128 位 hex key>），请运行 `npm run hash-password -- \"你的密码\"` 重新生成。",
    );
  }

  if (!authSecret) {
    problems.push("AUTH_SECRET 未配置。");
  } else if (authSecret.length < 32) {
    problems.push("AUTH_SECRET 长度不足 32 个字符。");
  } else if (isWeakSecret(authSecret)) {
    problems.push("AUTH_SECRET 使用了示例值或明显低熵的字符串。");
  }

  if (problems.length > 0) {
    throw new ConfigError(
      [
        "服务端环境变量配置错误，应用已停止处理请求：",
        ...problems.map((problem) => `- ${problem}`),
        "",
        "生成安全的 AUTH_SECRET：openssl rand -base64 48",
        "生成管理员密码哈希：npm run hash-password -- \"你的密码\"",
        "完整变量说明见 .env.example 与 README。",
      ].join("\n"),
    );
  }

  return { adminEmail, adminHash, authSecret, databaseUrl };
}

export const getAuthConfig = assertServerEnv;

export function passwordFingerprint(adminHash: string, authSecret: string) {
  // A short HMAC fingerprint lets old sessions die as soon as the password
  // hash or signing secret changes, without storing the hash in the cookie.
  return createHmac("sha256", authSecret).update(adminHash).digest("base64url").slice(0, 22);
}
