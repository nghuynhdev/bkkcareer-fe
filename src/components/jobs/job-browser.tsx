"use client";

import { Briefcase, Languages, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { fmt } from "@/lib/format";
import type { Job } from "@/lib/jobs";
import { JobCard } from "./job-card";

type TypeFilter = "all" | "FULL_TIME" | "PART_TIME";
type LangFilter = "all" | "zh" | "no-zh";

/**
 * Search + filters over the job list. All jobs are in the server-rendered
 * HTML (good for SEO); filtering only hides cards on the client.
 */
export function JobBrowser({ jobs, locale, t, clearLabel }: { jobs: Job[]; locale: Locale; t: Dictionary["jobs"]; clearLabel: string }) {
  const [q, setQ] = useState("");
  const [type, setType] = useState<TypeFilter>("all");
  const [lang, setLang] = useState<LangFilter>("all");

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return new Set(
      jobs
        .filter((job) => {
          if (type !== "all" && job.employmentType !== type) return false;
          if (lang === "zh" && !job.needsChinese) return false;
          if (lang === "no-zh" && job.needsChinese) return false;
          if (!needle) return true;
          const hay = [job.title, job.subtitle, job.summary, ...job.tags].join(" ").toLowerCase();
          return hay.includes(needle);
        })
        .map((j) => j.slug),
    );
  }, [jobs, q, type, lang]);

  const isFiltered = q !== "" || type !== "all" || lang !== "all";
  const reset = () => {
    setQ("");
    setType("all");
    setLang("all");
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-[1fr_13rem_13rem]">
        <div className="col-span-2 md:col-span-1">
          <label htmlFor="job-search" className="sr-only">
            {t.searchLabel}
          </label>
          <Input
            id="job-search"
            type="search"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            placeholder={t.searchPlaceholder}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onClear={() => setQ("")}
            clearLabel={clearLabel}
            leading={<Search aria-hidden />}
          />
        </div>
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
