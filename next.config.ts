import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/fitur", destination: "/features", permanent: true }];
  },
};

export default nextConfig;
