import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About } from "@/components/home/about";
import { ApplySteps } from "@/components/home/apply-steps";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Location } from "@/components/home/location";
import { JobBrowser } from "@/components/jobs/job-browser";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fmt } from "@/lib/format";
import { getJobs } from "@/lib/jobs";
import { pageAlternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const jobs = await getJobs(lang);
  const description = fmt(dict.meta.homeDescription, { count: jobs.length });
  return {
    title: { absolute: dict.meta.homeTitle },
    description,
    alternates: pageAlternates(lang, "/"),
    openGraph: { title: dict.meta.homeTitle, description, url: `/${lang}` },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, jobs] = await Promise.all([getDictionary(lang), getJobs(lang)]);

  return (
    <>
      <Hero locale={lang} dict={dict} jobs={jobs} />

      <section id="jobs" aria-labelledby="jobs-title" className="scroll-mt-16 py-14 sm:py-20">
        <Container>
          <SectionHeading id="jobs-title" title={dict.jobs.heading} sub={dict.jobs.sub} />
          <div className="mt-8">
            <JobBrowser jobs={jobs} locale={lang} t={dict.jobs} clearLabel={dict.ui.clear} />
          </div>
        </Container>
      </section>

      <About dict={dict} />
      <ApplySteps dict={dict} />
      <Faq dict={dict} />
      <Location dict={dict} />
    </>
  );
}
