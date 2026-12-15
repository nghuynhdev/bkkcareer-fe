import type { Job } from "@/data/jobs";
import { localeMeta, type Locale } from "@/i18n/config";

/** Replace {name} placeholders in a dictionary string. */
export function fmt(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
}

export function formatNumber(n: number, locale: Locale) {
  return new Intl.NumberFormat(localeMeta[locale].intl).format(n);
}

/** "20,000 – 35,000" or "50" (no unit). */
export function formatSalaryRange(s: Job["salary"], locale: Locale) {
  if (s.min === s.max) return formatNumber(s.min, locale);
  return `${formatNumber(s.min, locale)} – ${formatNumber(s.max, locale)}`;
}

/**
 * Human date for a YYYY-MM-DD string. Thai uses the Buddhist calendar
 * (e.g. "16 ธ.ค. 2569"), as Thai readers expect.
 */
export function formatDate(iso: string, locale: Locale) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(localeMeta[locale].intl, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Local Date → "YYYY-MM-DD" without timezone shift. */
export function toIsoDate(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
