import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /contact is samengevoegd met /over (sectie Contact).
  async redirects() {
    return [
      { source: "/contact", destination: "/over#contact", permanent: true },
      // Proefversie v0.1 van Wonen, vervangen door de analyse onder /thema/wonen.
      { source: "/thema/woningbeleid", destination: "/thema/wonen", permanent: true },
    ];
  },
};

export default nextConfig;
