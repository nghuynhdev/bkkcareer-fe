/**
 * Application rules shared by the form (client) and /api/apply (server),
 * so both sides accept and reject exactly the same input.
 */

export const APPLY_FIELDS = ["name", "phone", "email", "lineId", "position", "startDate", "message"] as const;
export type ApplyField = (typeof APPLY_FIELDS)[number];
export type ApplyValues = Record<ApplyField, string>;

export type ApplyErrorCode = "required" | "email" | "phone" | "position" | "fileType" | "fileSize";
export type ApplyErrors = Partial<Record<ApplyField | "resume", ApplyErrorCode>>;

/** Name of the hidden honeypot input; real visitors never fill it. */
export const HONEYPOT = "website";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?\d{9,13}$/;

export const MAX_LENGTH: Record<ApplyField, number> = {
  name: 120,
  phone: 30,
  email: 160,
  lineId: 60,
  position: 80,
  startDate: 10,
  message: 3000,
};

/** Vercel functions accept request bodies up to 4.5 MB; keep the file safely under that. */
export const RESUME_MAX_BYTES = 4 * 1024 * 1024;
export const RESUME_EXTENSIONS = ["pdf", "doc", "docx", "jpg", "jpeg", "png"] as const;
export const RESUME_ACCEPT = RESUME_EXTENSIONS.map((e) => `.${e}`).join(",");

export function normalizePhone(phone: string) {
  return phone.replace(/[\s().-]/g, "");
}

export function validateApply(v: ApplyValues, positions: readonly string[]): ApplyErrors {
  const e: ApplyErrors = {};
  if (!v.name.trim()) e.name = "required";

  const phone = normalizePhone(v.phone);
  if (!phone) e.phone = "required";
  else if (!PHONE.test(phone)) e.phone = "phone";

  if (!v.email.trim()) e.email = "required";
  else if (!EMAIL.test(v.email.trim())) e.email = "email";

  if (!positions.includes(v.position)) e.position = "position";

  if (v.startDate && !/^\d{4}-\d{2}-\d{2}$/.test(v.startDate)) e.startDate = "required";

  for (const key of APPLY_FIELDS) {
    if (v[key].length > MAX_LENGTH[key]) e[key] ??= "required";
  }
  return e;
}

export function validateResume(file: { name: string; size: number } | null): ApplyErrorCode | undefined {
  if (!file) return undefined;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!(RESUME_EXTENSIONS as readonly string[]).includes(ext)) return "fileType";
  if (file.size > RESUME_MAX_BYTES) return "fileSize";
  return undefined;
}
