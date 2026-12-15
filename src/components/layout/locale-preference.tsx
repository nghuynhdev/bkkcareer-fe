"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LOCALE_STORAGE_KEY, defaultLocale, hasLocale } from "@/i18n/config";

/**
 * "/" and "/jobs/x" serve Thai (see rewrites in next.config.ts).
 * If the visitor picked another language before, move them there.
 * URLs that already include a locale ("/en/...") are never redirected.
 */
export function LocalePreference() {
  const router = useRouter();

  useEffect(() => {
    const { pathname } = window.location;
    if (hasLocale(pathname.split("/")[1] ?? "")) return;

    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      return;
    }
    if (saved && hasLocale(saved) && saved !== defaultLocale) {
      router.replace(`/${saved}${pathname === "/" ? "" : pathname}`);
    }
  }, [router]);

  return null;
}
