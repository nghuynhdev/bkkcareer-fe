import "server-only";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/th";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  th: () => import("./dictionaries/th").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
  zh: () => import("./dictionaries/zh").then((m) => m.default),
  vi: () => import("./dictionaries/vi").then((m) => m.default),
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}

export type { Dictionary };
