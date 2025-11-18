import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Produce a standalone build which is convenient for Docker/other hosts
  output: 'standalone',
};

export default nextConfig;
