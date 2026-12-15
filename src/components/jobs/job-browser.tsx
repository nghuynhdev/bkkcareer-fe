"use client";

import { Briefcase, Languages } from "lucide-react";
import { useMemo, useState } from "react";
import { Select } from "@/components/ui/select";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { fmt } from "@/lib/format";
import type { Job } from "@/lib/jobs";
import { JobCard } from "./job-card";

type TypeFilter = "all" | "FULL_TIME" | "PART_TIME";
type LangFilter = "all" | "zh" | "no-zh";

/**
 * Filters over the job list (only a handful of roles, so no text search). All jobs are in the server-rendered
 * HTML (good for SEO); filtering only hides cards on the client.
 */
export function JobBrowser({ jobs, locale, t }: { jobs: Job[]; locale: Locale; t: Dictionary["jobs"] }) {
  const [type, setType] = useState<TypeFilter>("all");
  const [lang, setLang] = useState<LangFilter>("all");

  const visible = useMemo(() => {
    return new Set(
      jobs
        .filter((job) => {
          if (type !== "all" && job.employmentType !== type) return false;
          if (lang === "zh" && !job.needsChinese) return false;
          if (lang === "no-zh" && job.needsChinese) return false;
          return true;
        })
        .map((j) => j.slug),
    );
  }, [jobs, type, lang]);

  const isFiltered = type !== "all" || lang !== "all";
  const reset = () => {
    setType("all");
    setLang("all");
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 sm:max-w-xl sm:gap-3">
        <Select
          ariaLabel={t.typeLabel}
          value={type}
          onChange={(v) => setType(v as TypeFilter)}
          leading={<Briefcase aria-hidden />}
          options={[
            { value: "all", label: t.typeAll },
            { value: "FULL_TIME", label: t.fullTime },
            { value: "PART_TIME", label: t.partTime },
          ]}
        />
        <Select
          ariaLabel={t.langLabel}
          value={lang}
          onChange={(v) => setLang(v as LangFilter)}
          leading={<Languages aria-hidden />}
          options={[
            { value: "all", label: t.langAll },
            { value: "zh", label: t.langChinese },
            { value: "no-zh", label: t.langNoChinese },
          ]}
        />
      </div>

      <div className="mt-5 flex min-h-11 items-center justify-between gap-3">
        <p aria-live="polite" className="text-[15px] text-muted">
          {fmt(t.count, { count: visible.size })}
        </p>
        {isFiltered ? (
          <button
            type="button"
            onClick={reset}
            className="min-h-11 cursor-pointer rounded-full px-3 text-[15px] font-medium text-accent-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            {t.reset}
          </button>
        ) : null}
      </div>

      <ul className="mt-2 grid gap-3 sm:gap-4">
        {jobs.map((job, i) => (
          <li key={job.slug} hidden={!visible.has(job.slug)}>
            <JobCard job={job} locale={locale} index={i} labels={t} />
          </li>
        ))}
      </ul>

      {visible.size === 0 ? (
        <div className="mt-2 rounded-2xl border border-dashed border-line px-6 py-12 text-center">
          <p className="text-base text-muted">{t.empty}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-3 min-h-11 cursor-pointer rounded-full px-4 text-[15px] font-semibold text-accent-ink hover:bg-accent-soft"
          >
            {t.reset}
          </button>
        </div>
      ) : null}
    </div>
  );
}
