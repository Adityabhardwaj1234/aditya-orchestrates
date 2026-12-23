import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
  transpilePackages: ["three"],
  poweredByHeader: false,
};

export default nextConfig;
