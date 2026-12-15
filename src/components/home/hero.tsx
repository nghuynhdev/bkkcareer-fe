import { ArrowDown, MessageCircle } from "lucide-react";
import { AnchorButton, LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { lineUrl } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { fmt, formatNumber } from "@/lib/format";
import type { Job } from "@/lib/jobs";

export function Hero({ locale, dict, jobs }: { locale: Locale; dict: Dictionary; jobs: Job[] }) {
  const t = dict.hero;
  const monthly = jobs.filter((j) => j.salary.unit === "MONTH");
  const payMin = Math.min(...monthly.map((j) => j.salary.min));
  const payMax = Math.max(...monthly.map((j) => j.salary.max));
  const freshCount = jobs.filter((j) => j.freshGradOk).length;

  const facts = [
    { label: t.factOffice, value: t.factOfficeValue },
    { label: t.factHours, value: t.factHoursValue },
    { label: t.factPay, value: fmt(t.factPayValue, { min: formatNumber(payMin, locale), max: formatNumber(payMax, locale) }) },
    { label: t.factFresh, value: fmt(t.factFreshValue, { count: freshCount }) },
  ];

  return (
    <section aria-labelledby="hero-title" className="border-b border-line">
      <Container className="pt-8 pb-12 sm:pt-14 sm:pb-16 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-ink">
            <span aria-hidden className="size-2 rounded-full bg-accent" />
            {fmt(t.eyebrow, { count: jobs.length })}
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[2.6rem] font-bold leading-[1.12] tracking-tight text-ink text-balance sm:text-6xl lg:text-[4.25rem]"
          >
            {t.titleA}
            <br />
            <span className="text-accent">{t.titleB}</span>
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted text-pretty sm:text-lg">{t.lead}</p>

          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <LinkButton href={`/${locale}#jobs`} size="lg">
              {t.ctaJobs}
              <ArrowDown className="size-[18px]" aria-hidden />
            </LinkButton>
            <AnchorButton href={lineUrl()} target="_blank" rel="noopener noreferrer" variant="outline" size="lg">
              <MessageCircle className="size-[18px]" aria-hidden />
              {t.ctaLine}
            </AnchorButton>
          </div>
        </div>

        {/* "Ticket" card: the numbers people scan for first. */}
        <div className="mt-12 lg:mt-0">
          <div className="relative rounded-3xl bg-ink p-6 text-paper sm:p-8">
            <div className="flex items-end gap-4">
              <span className="font-serif text-[5.5rem] leading-[0.8] tabular-nums sm:text-[7rem]">
                {String(jobs.length).padStart(2, "0")}
              </span>
              <span className="pb-1 text-[15px] font-medium text-paper/75">{dict.jobs.heading}</span>
            </div>

            <div aria-hidden className="relative my-6 sm:my-7">
              <span className="absolute -left-9 top-1/2 size-6 -translate-y-1/2 rounded-full bg-paper sm:-left-11" />
              <span className="absolute -right-9 top-1/2 size-6 -translate-y-1/2 rounded-full bg-paper sm:-right-11" />
              <div className="border-t-2 border-dashed border-paper/20" />
            </div>

            <dl className="grid grid-cols-2 gap-x-5 gap-y-5">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[13px] font-medium uppercase tracking-wide text-paper/55">{f.label}</dt>
                  <dd className="mt-1 text-[15px] font-semibold leading-snug sm:text-base">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
