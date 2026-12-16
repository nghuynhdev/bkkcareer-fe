import type { Locale } from "@/i18n/config";

/** Values shared by several job postings. Edit here, not in each job file. */

/** Posting date of the current hiring round (YYYY-MM-DD). */
export const DATE_POSTED = "2026-12-16";

/**
 * Last day the current round accepts applications (YYYY-MM-DD, Bangkok time).
 * Google drops the postings after this day, so extend it if still hiring.
 */
export const VALID_THROUGH = "2027-03-16";

/** Standard office hours for full-time roles. */
export const OFFICE_HOURS: Record<Locale, string> = {
  th: "จันทร์ – ศุกร์ 09.00 – 18.00 น.",
  en: "Monday to Friday, 09:00 to 18:00",
  zh: "周一至周五 09:00–18:00",
  vi: "Thứ 2 đến thứ 6, 09:00 đến 18:00",
};
