import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Set BASE_PATH=/portfolio to serve the site from a folder of a shared domain.
  basePath: process.env.BASE_PATH || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH ?? "" },
  // Pictures and CV files uploaded in the Django admin, served under the site's own address.
  // Without an admin (Vercel) the published copies in public/media are served instead.
  async rewrites() {
    const api = (process.env.CONTENT_API_URL ?? "").replace(/\/$/, "");
    return api ? [{ source: "/media/:path*", destination: `${api}/media/:path*` }] : [];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
