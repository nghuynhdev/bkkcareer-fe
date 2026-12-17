import type { NextConfig } from "next";
import { LOCALE_COOKIE, defaultLocale, locales } from "./src/i18n/config";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Paths without a locale ("/", "/jobs/x") have no page of their own.
  // Visitors who picked a language go to it (temporary, depends on the cookie);
  // everyone else, crawlers included, gets a 301 to the default locale.
  async redirects() {
    return ["/", "/jobs/:slug"].flatMap((source) => {
      const suffix = source === "/" ? "" : source;
      return [
        {
          source,
          has: [{ type: "cookie" as const, key: LOCALE_COOKIE, value: `(?<lang>${locales.join("|")})` }],
          destination: `/:lang${suffix}`,
          permanent: false,
        },
        { source, destination: `/${defaultLocale}${suffix}`, statusCode: 301 as const },
      ];
    });
  },
  // Keep browsers from caching the 301, or a language picked later would be ignored.
  async headers() {
    return ["/", "/jobs/:slug"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "private, no-cache" }],
    }));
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
