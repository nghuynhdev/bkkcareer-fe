import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { Container } from "@/components/ui/container";
import { company, lineUrl } from "@/data/site";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Job } from "@/lib/jobs";

export function SiteFooter({ locale, dict, jobs }: { locale: Locale; dict: Dictionary; jobs: Job[] }) {
  return (
    <footer className="mt-auto bg-ink text-paper">
      <Container className="grid gap-10 py-12 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-9" />
            <p className="text-lg font-bold">Rich and Fun</p>
          </div>
          <p className="mt-4 text-[15px] text-paper/75">{company.legalName}</p>
          <address className="mt-1 text-[15px] not-italic leading-relaxed text-paper/75">
            {dict.location.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <ul className="mt-4 text-[15px]">
            <li>
              <a className="inline-flex min-h-11 items-center underline decoration-paper/30 underline-offset-4 hover:decoration-paper" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center underline decoration-paper/30 underline-offset-4 hover:decoration-paper"
                href={lineUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                LINE: {company.lineId}
              </a>
            </li>
            <li className="flex min-h-11 items-center text-paper/75">WeChat: {company.wechatId}</li>
          </ul>
        </div>

        <nav aria-label={dict.nav.jobs}>
          <p className="text-sm font-semibold uppercase tracking-wider text-paper/55">{dict.nav.jobs}</p>
          <ul className="mt-4 space-y-1 text-[15px]">
            {jobs.map((job) => (
              <li key={job.slug}>
                <Link
                  href={`/${locale}/jobs/${job.slug}`}
                  className="inline-flex min-h-11 items-center text-paper/85 hover:text-paper hover:underline hover:underline-offset-4"
                >
                  {job.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={dict.nav.language}>
          <p className="text-sm font-semibold uppercase tracking-wider text-paper/55">{dict.nav.language}</p>
          <ul className="mt-4 space-y-1 text-[15px]">
            {locales.map((l) => (
              <li key={l}>
                <Link
                  href={`/${l}`}
                  hrefLang={localeMeta[l].hreflang}
                  lang={localeMeta[l].htmlLang}
                  aria-current={l === locale ? "true" : undefined}
                  className="inline-flex min-h-11 items-center text-paper/85 hover:text-paper aria-[current]:font-semibold aria-[current]:text-paper"
                >
                  {localeMeta[l].label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-paper/10">
        <Container className="flex flex-col gap-1 py-5 pb-[max(env(safe-area-inset-bottom),20px)] text-sm text-paper/55 sm:flex-row sm:justify-between">
          <p>{dict.footer.note}</p>
          <p>
            © 2026 {company.legalNameEn} {dict.footer.rights}
          </p>
        </Container>
      </div>
    </footer>
  );
}
