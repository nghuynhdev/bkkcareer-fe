"use client";

import { Check, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { PopoverSheet } from "@/components/ui/popover-sheet";
import { LOCALE_STORAGE_KEY, hasLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/** Path without the locale segment: "/th/jobs/x" → "/jobs/x". */
function stripLocale(pathname: string) {
  const parts = pathname.split("/");
  if (hasLocale(parts[1] ?? "")) parts.splice(1, 1);
  const rest = parts.join("/");
  return rest === "" || rest === "/" ? "" : rest;
}

export function LangSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const rest = stripLocale(pathname);
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  function remember(l: Locale) {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, l);
    } catch {
      // storage disabled (private mode); switching still works through the URL
    }
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${label}: ${localeMeta[locale].label}`}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[15px] font-medium text-ink transition-colors hover:bg-paper-deep"
      >
        <Globe className="size-[18px]" aria-hidden />
        <span>{localeMeta[locale].short}</span>
      </button>

      <PopoverSheet open={open} onClose={close} containerRef={containerRef} title={label} align="end" className="sm:w-52">
        <ul className="flex flex-col gap-0.5">
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={`/${l}${rest}`}
                hrefLang={localeMeta[l].hreflang}
                lang={localeMeta[l].htmlLang}
                aria-current={l === locale ? "true" : undefined}
                onClick={() => remember(l)}
                className={cn(
                  "flex min-h-12 items-center justify-between gap-3 rounded-xl px-3.5 text-base transition-colors hover:bg-paper-deep sm:min-h-11 sm:text-[15px]",
                  l === locale ? "font-semibold text-ink" : "text-ink-soft",
                )}
              >
                {localeMeta[l].label}
                <Check aria-hidden className={cn("size-5 text-accent", l !== locale && "invisible")} />
              </Link>
            </li>
          ))}
        </ul>
      </PopoverSheet>
    </div>
  );
}
