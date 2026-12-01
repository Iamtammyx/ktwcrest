import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve modern formats; AVIF first, WebP as the fallback.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
