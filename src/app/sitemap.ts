import type { MetadataRoute } from "next";
import { jobRecords } from "@/data/jobs";
import { SITE_URL } from "@/data/site";
import { languageAlternates, locales } from "@/i18n/config";

function absolute(map: Record<string, string>) {
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [k, `${SITE_URL}${v}`]));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = jobRecords.map((j) => j.datePosted).sort().at(-1) ?? "2026-12-16";

  const home = locales.map((l) => ({
    url: `${SITE_URL}/${l}`,
    lastModified: new Date(`${latest}T00:00:00+07:00`),
    changeFrequency: "weekly" as const,
    priority: 1,
    alternates: { languages: absolute(languageAlternates("/")) },
  }));

  const jobs = jobRecords.flatMap((job) =>
    locales.map((l) => ({
      url: `${SITE_URL}/${l}/jobs/${job.slug}`,
      lastModified: new Date(`${job.datePosted}T00:00:00+07:00`),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: { languages: absolute(languageAlternates(`/jobs/${job.slug}`)) },
    })),
  );

  return [...home, ...jobs];
}
