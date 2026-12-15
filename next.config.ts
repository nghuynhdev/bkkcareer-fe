import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Paths without a locale ("/", "/jobs/x") serve the Thai version, URL unchanged.
  // Returning visitors are then moved to their saved language on the client
  // (see components/layout/locale-preference.tsx).
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/th" },
        { source: "/jobs/:slug", destination: "/th/jobs/:slug" },
      ],
    };
  },
  partialPrefetching: true,
  reactCompiler: true,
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
