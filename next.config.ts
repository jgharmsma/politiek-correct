import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /contact is samengevoegd met /over (sectie Contact).
  async redirects() {
    return [{ source: "/contact", destination: "/over#contact", permanent: true }];
  },
};

export default nextConfig;
