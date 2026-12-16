import type { Locale } from "@/i18n/config";

export type EmploymentType = "FULL_TIME" | "PART_TIME";

/** Text of a job in one language. */
export type JobContent = {
  title: string;
  subtitle: string;
  summary: string; // one line, used on cards and as meta description
  intro?: string;
  responsibilities: string[];
  qualifications: string[];
  niceToHave: string[];
  perks: string[];
  tags: string[];
  schedule: string;
  salaryExtra?: string; // "+ KPI + bonus"
  salaryNote?: string; // "based on experience"
};

export type JobRecord = {
  slug: string;
  employmentType: EmploymentType;
  salary: { min: number; max: number; unit: "MONTH" | "HOUR" };
  datePosted: string; // YYYY-MM-DD
  validThrough: string; // YYYY-MM-DD, last day open
  needsChinese: boolean;
  freshGradOk: boolean;
  content: Record<Locale, JobContent>;
};

/** A job resolved to one language, what pages and components use. */
export type Job = Omit<JobRecord, "content"> & JobContent;
