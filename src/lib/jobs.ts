import { jobRecords, type Job, type JobRecord } from "@/data/jobs";
import type { Locale } from "@/i18n/config";

/**
 * Data-access layer for job postings. Pages and components only import from
 * here. When bkkcareer-be-cms is ready, replace these bodies with CMS fetches.
 */

function localize(record: JobRecord, locale: Locale): Job {
  const { content, ...base } = record;
  return { ...base, ...content[locale] };
}

export async function getJobs(locale: Locale): Promise<Job[]> {
  "use cache";
  return jobRecords.map((r) => localize(r, locale));
}

export async function getJob(locale: Locale, slug: string): Promise<Job | undefined> {
  "use cache";
  const record = jobRecords.find((r) => r.slug === slug);
  return record ? localize(record, locale) : undefined;
}

export async function getJobSlugs(): Promise<string[]> {
  "use cache";
  return jobRecords.map((r) => r.slug);
}

export type { Job };
