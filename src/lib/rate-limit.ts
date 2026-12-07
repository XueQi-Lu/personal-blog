import "server-only";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
const MAX_BUCKETS = 5000;

type Bucket = { failures: number[] };

const buckets = new Map<string, Bucket>();

function prune(now: number) {
  if (buckets.size <= MAX_BUCKETS) return;
  for (const [key, bucket] of buckets) {
    bucket.failures = bucket.failures.filter((time) => now - time < WINDOW_MS);
    if (bucket.failures.length === 0) buckets.delete(key);
  }
}

export function getClientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headers.get("x-real-ip")?.trim() || "unknown";
}

export function loginRateLimitKey(ip: string, email: string) {
  return `${ip}|${email.trim().toLowerCase()}`;
}

export function checkLoginRateLimit(key: string, now = Date.now()) {
  const bucket = buckets.get(key);
  if (!bucket) return { allowed: true, failures: 0, retryAfterSeconds: 0 };

  bucket.failures = bucket.failures.filter((time) => now - time < WINDOW_MS);
  if (bucket.failures.length === 0) {
    buckets.delete(key);
    return { allowed: true, failures: 0, retryAfterSeconds: 0 };
  }

  if (bucket.failures.length < MAX_FAILURES) {
    return { allowed: true, failures: bucket.failures.length, retryAfterSeconds: 0 };
  }

  const expireAt = bucket.failures[0] + WINDOW_MS;
  return {
    allowed: false,
    failures: bucket.failures.length,
    retryAfterSeconds: Math.max(1, Math.ceil((expireAt - now) / 1000)),
  };
}

/** Record a failure and return the increasing delay for this attempt. */
export function recordLoginFailure(key: string, now = Date.now()) {
  prune(now);
  const bucket = buckets.get(key) ?? { failures: [] };
  bucket.failures = bucket.failures.filter((time) => now - time < WINDOW_MS);
  bucket.failures.push(now);
  buckets.set(key, bucket);

  const exponent = Math.max(0, bucket.failures.length - 1);
  return Math.min(250 * 2 ** exponent, 4000);
}

export function clearLoginRateLimit(key: string) {
  buckets.delete(key);
}
