import type { Metadata } from "next";
import type { Job } from "@/data/jobs";
import { SITE_URL, company } from "@/data/site";
import { languageAlternates, localeMeta, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

const address = {
  "@type": "PostalAddress",
  streetAddress: `${company.address.streetEn}, PIER 111 Building M2, 19th Floor`,
  addressLocality: company.address.localityEn,
  addressRegion: company.address.regionEn,
  postalCode: company.address.postalCode,
  addressCountry: company.address.country,
} as const;

/** canonical + hreflang for a path like "/" or "/jobs/x". */
export function pageAlternates(locale: Locale, path: string): Metadata["alternates"] {
  const suffix = path === "/" ? "" : path;
  return { canonical: `/${locale}${suffix}`, languages: languageAlternates(path) };
}

export function openGraphLocale(locale: Locale) {
  return {
    locale: localeMeta[locale].ogLocale,
    alternateLocale: Object.values(localeMeta)
      .map((m) => m.ogLocale)
      .filter((l) => l !== localeMeta[locale].ogLocale),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    legalName: company.legalNameEn,
    alternateName: company.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    email: company.email,
    address,
  };
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function list(title: string, items: string[]) {
  if (!items.length) return "";
  return `<p><strong>${escapeHtml(title)}</strong></p><ul>${items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
}

/** Google for Jobs: https://developers.google.com/search/docs/appearance/structured-data/job-posting */
export function jobPostingJsonLd(job: Job, locale: Locale, dict: Dictionary) {
  const description = [
    `<p>${escapeHtml(job.intro ?? job.summary)}</p>`,
    list(dict.job.responsibilities, job.responsibilities),
    list(dict.job.qualifications, job.qualifications),
    list(dict.job.niceToHave, job.niceToHave),
    list(dict.job.perks, job.perks),
    `<p><strong>${escapeHtml(dict.job.schedule)}</strong>: ${escapeHtml(job.schedule)}</p>`,
    `<p><strong>${escapeHtml(dict.job.contactHeading)}</strong>: ${company.email}, LINE / WeChat: ${company.lineId}</p>`,
  ].join("");

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description,
    inLanguage: localeMeta[locale].hreflang,
    identifier: { "@type": "PropertyValue", name: company.name, value: job.slug },
    datePosted: job.datePosted,
    validThrough: `${job.validThrough}T23:59:59+07:00`,
    employmentType: job.employmentType,
    directApply: false,
    hiringOrganization: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: company.name,
      sameAs: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
    },
    jobLocation: { "@type": "Place", address },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "THB",
      value: {
        "@type": "QuantitativeValue",
        ...(job.salary.min === job.salary.max
          ? { value: job.salary.min }
          : { minValue: job.salary.min, maxValue: job.salary.max }),
        unitText: job.salary.unit,
      },
    },
    url: `${SITE_URL}/${locale}/jobs/${job.slug}`,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

/** Safe serializer for <script type="application/ld+json"> (per Next.js JSON-LD guide). */
export function toJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
