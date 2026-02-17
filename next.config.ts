import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sasconstructions.in",
        port: "",
        pathname: "/api/media/**", // allow images from /api/media/
      },
    ],
  },
};

export default nextConfig;
