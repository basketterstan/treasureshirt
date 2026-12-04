import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: '/kassa', destination: '/kassa.html', permanent: false },
      { source: '/kassa/:hash*', destination: '/kassa.html', permanent: false },
    ];
  },
};

export default nextConfig;
