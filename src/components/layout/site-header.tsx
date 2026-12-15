import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LangSwitcher } from "./lang-switcher";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const home = `/${locale}`;
  const nav = [
    { href: `${home}#jobs`, label: dict.nav.jobs },
    { href: `${home}#about`, label: dict.nav.about },
    { href: `${home}#apply-steps`, label: dict.nav.howToApply },
    { href: `${home}#faq`, label: dict.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/95 backdrop-blur-sm supports-[backdrop-filter]:bg-paper/85">
      <Container className="flex h-15 items-center justify-between gap-3 sm:h-17">
        <Link href={home} className="flex min-h-11 items-center gap-2.5" aria-label="Rich and Fun Careers">
          <BrandMark className="size-8 sm:size-9" />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight text-ink sm:text-base">Rich and Fun</span>
            <span className="mt-1 font-serif text-[13px] italic text-muted">Careers</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-[15px] font-medium text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <LangSwitcher locale={locale} label={dict.nav.language} />
          <LinkButton href={`${home}#jobs`} variant="ink" className="min-h-10 px-4 text-sm sm:min-h-11 sm:px-5 sm:text-[15px]">
            {dict.nav.apply}
          </LinkButton>
        </div>
      </Container>
    </header>
  );
}
