import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Locale } from "@/i18n/config";
import { formatSalaryRange } from "@/lib/format";
import type { Job } from "@/lib/jobs";

export type JobCardLabels = {
  perMonth: string;
  perHour: string;
  fullTime: string;
  partTime: string;
  freshGrad: string;
  chinese: string;
  view: string;
};

export function JobCard({ job, locale, labels, index }: { job: Job; locale: Locale; labels: JobCardLabels; index: number }) {
  const unit = job.salary.unit === "HOUR" ? labels.perHour : labels.perMonth;

  return (
    <Link
      href={`/${locale}/jobs/${job.slug}`}
      className="group relative grid gap-4 rounded-2xl border border-line bg-surface p-5 transition-[border-color,box-shadow,transform] duration-200 hover:border-ink/70 hover:shadow-[0_6px_24px_rgba(22,20,15,0.07)] active:scale-[0.995] sm:p-6 md:grid-cols-[3.5rem_1fr_auto] md:items-center md:gap-6"
    >
      <span aria-hidden className="hidden font-serif text-4xl leading-none text-muted/50 md:block">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="min-w-0">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          <Badge tone={job.employmentType === "PART_TIME" ? "accent" : "neutral"}>
            {job.employmentType === "PART_TIME" ? labels.partTime : labels.fullTime}
          </Badge>
          {job.freshGradOk ? <Badge tone="green">{labels.freshGrad}</Badge> : null}
          {job.needsChinese ? <Badge tone="ink">{labels.chinese}</Badge> : null}
        </div>
        <h3 className="text-lg font-semibold leading-snug text-ink sm:text-xl">{job.title}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-muted">{job.subtitle}</p>
      </div>

      <div className="flex items-end justify-between gap-4 border-t border-line pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
        <p className="leading-tight md:text-right">
          <span className="block text-lg font-semibold tabular-nums text-accent-ink sm:text-xl">
            {formatSalaryRange(job.salary, locale)}
          </span>
          <span className="text-sm text-muted">
            {unit}
            {job.salaryExtra ? ` ${job.salaryExtra}` : ""}
          </span>
        </p>
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <span className="sr-only">{labels.view}</span>
    </Link>
  );
}
