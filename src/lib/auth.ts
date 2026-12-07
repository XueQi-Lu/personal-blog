import "server-only";

import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getAuthConfig, passwordFingerprint } from "@/lib/env";

const COOKIE_NAME = "nb_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const scryptAsync = promisify(scrypt) as (
  password: string | Buffer,
  salt: string | Buffer,
  keylen: number,
) => Promise<Buffer>;

export type Session = { email: string; fp: string; exp: number };

function b64url(input: Buffer | string) {
  return Buffer.from(input).toString("base64url");
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function createSessionToken(email: string) {
  const config = getAuthConfig();
  const payload = b64url(
    JSON.stringify({
      email,
      fp: passwordFingerprint(config.adminHash, config.authSecret),
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    }),
  );
  return `${payload}.${sign(payload, config.authSecret)}`;
}

export function verifySessionToken(token: string | undefined | null): Session | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const config = getAuthConfig();
  const expected = sign(payload, config.authSecret);
  if (!safeEqual(signature, expected)) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString()) as Session;
    if (!session?.email || typeof session.exp !== "number" || !session.fp) return null;
    if (session.exp * 1000 < Date.now()) return null;
    // Bind the cookie to the current admin account and password hash. A password
    // change (or ADMIN_EMAIL change) invalidates every existing session.
    if (!safeEqual(session.email, config.adminEmail)) return null;
    if (!safeEqual(session.fp, passwordFingerprint(config.adminHash, config.authSecret))) return null;
    return session;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<Session | null> {
  const store = await cookies();
  return verifySessionToken(store.get(COOKIE_NAME)?.value);
}

/** Use at the top of every protected page / server action. */
export async function requireSession(): Promise<Session> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function requireSessionForAction(): Promise<Session> {
  const session = await getSession();
  if (!session) throw new Error("未登录或会话已过期，请重新登录。");
  return session;
}

export async function setSessionCookie(email: string) {
  const store = await cookies();
  store.set(COOKIE_NAME, createSessionToken(email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

/* -------------------------------------------------------------------------- */
/* Password hashing (scrypt, no native deps)                                   */
/* -------------------------------------------------------------------------- */

const SCRYPT_KEYLEN = 64;

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await scryptAsync(password, salt, SCRYPT_KEYLEN);
  // Colon-separated on purpose: `$` would be expanded by dotenv in .env files.
  return `scrypt:${salt.toString("hex")}:${key.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string | undefined) {
  if (!stored) return false;
  const parts = stored.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  try {
    const salt = Buffer.from(parts[1], "hex");
    const expected = Buffer.from(parts[2], "hex");
    if (salt.length === 0 || expected.length === 0) return false;
    const actual = await scryptAsync(password, salt, expected.length);
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

export function safeEqualStrings(a: string, b: string) {
  return safeEqual(a, b);
}
