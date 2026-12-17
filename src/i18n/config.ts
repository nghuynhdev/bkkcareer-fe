export const locales = ["th", "en", "zh", "vi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "th";

/** Cookie with the language the visitor picked, read by the redirects in next.config.ts. */
export const LOCALE_COOKIE = "bkkcareer_locale";

export const localeMeta: Record<
  Locale,
  { label: string; short: string; htmlLang: string; hreflang: string; ogLocale: string; intl: string }
> = {
  th: { label: "ไทย", short: "TH", htmlLang: "th", hreflang: "th", ogLocale: "th_TH", intl: "th-TH" },
  en: { label: "English", short: "EN", htmlLang: "en", hreflang: "en", ogLocale: "en_US", intl: "en-GB" },
  zh: { label: "中文", short: "中文", htmlLang: "zh-Hans", hreflang: "zh-Hans", ogLocale: "zh_CN", intl: "zh-CN" },
  vi: { label: "Tiếng Việt", short: "VI", htmlLang: "vi", hreflang: "vi", ogLocale: "vi_VN", intl: "vi-VN" },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** hreflang map for <link rel="alternate">, used by metadata and sitemap. */
export function languageAlternates(path: string) {
  const suffix = path === "/" ? "" : path;
  const out: Record<string, string> = {};
  for (const l of locales) out[localeMeta[l].hreflang] = `/${l}${suffix}`;
  out["x-default"] = `/${defaultLocale}${suffix}`;
  return out;
}
