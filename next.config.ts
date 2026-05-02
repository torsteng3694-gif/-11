import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker 生产镜像用：输出独立 Node server，镜像体积可以压到 ~200MB
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  experimental: {
    serverActions: { bodySizeLimit: "10mb" },
  },
};

export default nextConfig;
