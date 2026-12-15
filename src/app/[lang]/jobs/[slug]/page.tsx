import { ArrowLeft, Banknote, Briefcase, CalendarClock, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ApplyForm } from "@/components/jobs/apply-form";
import { ContactList } from "@/components/jobs/contact-card";
import { JobCard } from "@/components/jobs/job-card";
import { MobileApplyBar } from "@/components/jobs/mobile-apply-bar";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { hasLocale, localeMeta } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fmt, formatDate, formatSalaryRange } from "@/lib/format";
import { getJob, getJobSlugs, getJobs } from "@/lib/jobs";
import { breadcrumbJsonLd, jobPostingJsonLd, pageAlternates } from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = await getJobSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/jobs/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const [dict, job] = await Promise.all([getDictionary(lang), getJob(lang, slug)]);
  if (!job) return {};
  const unit = job.salary.unit === "HOUR" ? dict.jobs.perHour : dict.jobs.perMonth;
  const title = fmt(dict.meta.jobTitle, { title: job.title, salary: `${formatSalaryRange(job.salary, lang)} ${unit}` });
  return {
    title,
    description: job.summary,
    alternates: pageAlternates(lang, `/jobs/${slug}`),
    openGraph: { type: "article", title, description: job.summary, url: `/${lang}/jobs/${slug}` },
  };
}

function Section({ title, items, marker = "dot" }: { title: string; items: string[]; marker?: "dot" | "plus" }) {
  if (!items.length) return null;
  return (
    <section className="border-t border-line pt-7">
      <h2 className="text-xl font-bold text-ink sm:text-2xl">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3.5 text-base leading-relaxed text-ink-soft sm:text-[17px]">
            <span aria-hidden className="mt-[0.7em] shrink-0">
              {marker === "plus" ? (
                <span className="block text-sm font-bold leading-none text-green">+</span>
              ) : (
                <span className="block size-1.5 rotate-45 bg-accent" />
              )}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-paper-deep text-ink [&>svg]:size-[18px]">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-sm text-muted">{label}</dt>
        <dd className="text-[15px] font-semibold leading-snug text-ink">{children}</dd>
      </div>
    </div>
  );
}

export default async function JobPage({ params }: PageProps<"/[lang]/jobs/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, job, jobs] = await Promise.all([getDictionary(lang), getJob(lang, slug), getJobs(lang)]);
  if (!job) notFound();

  const t = dict.job;
  const salary = formatSalaryRange(job.salary, lang);
  const unit = job.salary.unit === "HOUR" ? dict.jobs.perHour : dict.jobs.perMonth;
  const others = jobs.filter((j) => j.slug !== job.slug);
  const homePath = `/${lang}`;

  return (
    <>
      <JsonLd data={jobPostingJsonLd(job, lang, dict)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.nav.home, path: homePath },
          { name: job.title, path: `${homePath}/jobs/${job.slug}` },
        ])}
      />

      <article className="pb-28 lg:pb-0">
        <header className="border-b border-line">
          <Container className="pt-5 pb-8 sm:pt-8 sm:pb-12">
            <nav aria-label="Breadcrumb">
              <Link
                href={`${homePath}#jobs`}
                className="-ml-3 inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[15px] font-medium text-muted transition-colors hover:bg-paper-deep hover:text-ink"
              >
                <ArrowLeft className="size-4" aria-hidden />
                {t.back}
              </Link>
            </nav>

            <div className="mt-4 flex flex-wrap gap-1.5">
              <Badge tone={job.employmentType === "PART_TIME" ? "accent" : "neutral"}>
                {job.employmentType === "PART_TIME" ? dict.jobs.partTime : dict.jobs.fullTime}
              </Badge>
              {job.freshGradOk ? <Badge tone="green">{dict.jobs.freshGrad}</Badge> : null}
              {job.needsChinese ? <Badge tone="ink">{dict.jobs.chinese}</Badge> : null}
            </div>

            <h1 className="mt-4 text-[2rem] font-bold leading-[1.18] tracking-tight text-ink text-balance sm:text-5xl">{job.title}</h1>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-lg">{job.subtitle}</p>

            <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-3xl font-bold tabular-nums text-accent-ink sm:text-4xl">{salary}</span>
              <span className="text-base text-muted">
                {unit}
                {job.salaryExtra ? ` ${job.salaryExtra}` : ""}
                {job.salaryNote ? ` (${job.salaryNote})` : ""}
              </span>
            </p>

            <dl className="mt-7 grid gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
              <Fact icon={<Banknote aria-hidden />} label={job.salary.unit === "HOUR" ? t.wage : t.salary}>
                {salary} {unit}
              </Fact>
              <Fact icon={<Briefcase aria-hidden />} label={t.type}>
                {job.employmentType === "PART_TIME" ? dict.jobs.partTime : dict.jobs.fullTime}
              </Fact>
              <Fact icon={<CalendarClock aria-hidden />} label={t.schedule}>
                {job.schedule}
              </Fact>
              <Fact icon={<MapPin aria-hidden />} label={t.location}>
                {t.locationValue}
              </Fact>
            </dl>
          </Container>
        </header>

        <Container className="grid gap-12 py-10 sm:py-14 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div className="min-w-0 space-y-8">
            {job.intro ? <p className="text-lg leading-relaxed text-ink text-pretty">{job.intro}</p> : null}
            <Section title={t.responsibilities} items={job.responsibilities} />
            <Section title={t.qualifications} items={job.qualifications} />
            <Section title={t.niceToHave} items={job.niceToHave} marker="plus" />
            <Section title={t.perks} items={job.perks} marker="plus" />
            <p className="border-t border-line pt-6 text-sm text-muted">
              {t.posted} <time dateTime={job.datePosted}>{formatDate(job.datePosted, lang)}</time>
            </p>

            <section id="apply" aria-labelledby="apply-title" className="scroll-mt-20 rounded-3xl border border-line bg-surface p-5 sm:p-8">
              <h2 id="apply-title" className="text-2xl font-bold text-ink">
                {dict.form.heading}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{dict.form.lead}</p>
              <div className="mt-6">
                <ApplyForm
                  t={dict.form}
                  ui={dict.ui}
                  positions={jobs.map((j) => ({ value: j.slug, label: j.title }))}
                  defaultPosition={job.slug}
                  locale={lang}
                  intlLocale={localeMeta[lang].intl}
                />
              </div>
            </section>

            <section aria-labelledby="contact-title" className="lg:hidden">
              <h2 id="contact-title" className="text-xl font-bold text-ink">
                {t.contactHeading}
              </h2>
              <p className="mt-1 text-[15px] text-muted">{t.contactLead}</p>
              <div className="mt-4">
                <ContactList dict={dict} jobTitle={job.title} />
              </div>
            </section>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-3xl bg-ink p-6 text-paper">
                <p className="text-sm text-paper/60">{job.salary.unit === "HOUR" ? t.wage : t.salary}</p>
                <p className="mt-1 text-3xl font-bold tabular-nums">{salary}</p>
                <p className="text-sm text-paper/70">
                  {unit}
                  {job.salaryExtra ? ` ${job.salaryExtra}` : ""}
                </p>
                <LinkButton href="#apply" className="mt-5 w-full">
                  {t.applyNow}
                </LinkButton>
              </div>
              <div>
                <h2 className="text-base font-semibold text-ink">{t.contactHeading}</h2>
                <p className="mt-0.5 text-sm text-muted">{t.contactLead}</p>
                <div className="mt-3">
                  <ContactList dict={dict} jobTitle={job.title} />
                </div>
              </div>
            </div>
          </aside>
        </Container>

        {others.length ? (
          <section aria-labelledby="others-title" className="border-t border-line bg-paper-deep py-12 sm:py-16">
            <Container>
              <h2 id="others-title" className="text-2xl font-bold text-ink sm:text-3xl">
                {t.otherJobs}
              </h2>
              <ul className="mt-6 grid gap-3 sm:gap-4">
                {others.map((o) => (
                  <li key={o.slug}>
                    <JobCard job={o} locale={lang} index={jobs.indexOf(o)} labels={dict.jobs} />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}
      </article>

      <MobileApplyBar targetId="apply" salary={salary} unit={unit} cta={t.applyNow} />
    </>
  );
}
