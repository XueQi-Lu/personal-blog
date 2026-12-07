let warned = false;

function warnMissing() {
  if (warned) return;
  warned = true;
  console.warn(
    "[site-url] NEXT_PUBLIC_SITE_URL 未配置或格式不正确；metadata 将回退为相对路径。生产环境请配置完整 URL（例如 https://example.com）。",
  );
}

/** Public site origin without a trailing slash, or null when unavailable. */
export function getSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      const url = new URL(raw);
      if (url.protocol === "http:" || url.protocol === "https:") {
        return url.origin;
      }
    } catch {
      /* fall through */
    }
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  warnMissing();
  return null;
}

/** URL for canonical/sitemap entries; relative when no origin is configured. */
export function absoluteUrl(path: string) {
  const base = getSiteUrl();
  return base ? `${base}${path.startsWith("/") ? path : `/${path}`}` : path;
}

export function getMetadataBase() {
  const base = getSiteUrl();
  return base ? new URL(base) : undefined;
}
