import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow external image domains if you use remote profile photos
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
