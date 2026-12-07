import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Vercel Blob (and any external cover image URL the admin pastes in) is allowed.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
    dangerouslyAllowSVG: true,
  },
  eslint: {
    // `npm run lint` is the source of truth; keep builds fast and deterministic.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
