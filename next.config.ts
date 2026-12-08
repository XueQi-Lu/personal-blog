import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Only Vercel Blob uploads may go through the optimizer. Arbitrary pasted
    // URLs are rendered with a plain <img> fallback instead.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  eslint: {
    // `npm run lint` is the source of truth; keep builds fast and deterministic.
    ignoreDuringBuilds: true,
  },
  async headers() {
    return [
      {
        // Mirrored by scripts/fetch-fonts.mjs with content-hashed filenames.
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

if (!process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "[config] NEXT_PUBLIC_SITE_URL 未配置：canonical/OG 将使用相对路径，请在 Vercel 环境变量中设置站点完整 URL。",
  );
}

export default nextConfig;
