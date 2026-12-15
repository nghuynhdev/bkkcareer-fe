import nodemailer from "nodemailer";
import { jobRecords } from "@/data/jobs";
import { company } from "@/data/site";
import { hasLocale } from "@/i18n/config";
import {
  APPLY_FIELDS,
  HONEYPOT,
  normalizePhone,
  validateApply,
  validateResume,
  type ApplyValues,
} from "@/lib/apply";

/**
 * Sends an application to HR through Gmail SMTP (same setup as the portfolio site).
 * Env: GMAIL_USER, GMAIL_APP_PASSWORD; optional APPLY_TO_EMAIL (defaults to company.email).
 */

const LABELS: Record<keyof ApplyValues, string> = {
  position: "ตำแหน่ง / Position",
  name: "ชื่อ / Name",
  phone: "โทร / Phone",
  email: "อีเมล / Email",
  lineId: "LINE ID",
  startDate: "เริ่มงานได้ / Start date",
  message: "แนะนำตัว / About",
};

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function json(body: object, status: number) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  // Bots fill every field; pretend success so they don't retry.
  if (String(form.get(HONEYPOT) ?? "")) return json({ ok: true }, 200);

  const values = Object.fromEntries(APPLY_FIELDS.map((k) => [k, String(form.get(k) ?? "").trim()])) as ApplyValues;
  const resumeEntry = form.get("resume");
  const resume = resumeEntry instanceof File && resumeEntry.size > 0 ? resumeEntry : null;
  const localeRaw = String(form.get("locale") ?? "");

  const errors = validateApply(
    values,
    jobRecords.map((j) => j.slug),
  );
  const resumeError = validateResume(resume);
  if (resumeError) errors.resume = resumeError;
  if (Object.keys(errors).length) return json({ error: "invalid", fields: errors }, 422);

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error("[apply] GMAIL_USER / GMAIL_APP_PASSWORD not configured");
    return json({ error: "not_configured" }, 500);
  }

  const job = jobRecords.find((j) => j.slug === values.position)!;
  const positionLabel = job.content.th.title;
  const rows: [string, string][] = [
    [LABELS.position, positionLabel],
    [LABELS.name, values.name],
    [LABELS.phone, normalizePhone(values.phone)],
    [LABELS.email, values.email],
    [LABELS.lineId, values.lineId || "-"],
    [LABELS.startDate, values.startDate || "-"],
  ];
  const language = hasLocale(localeRaw) ? localeRaw.toUpperCase() : "-";

  const html = `
    <h2 style="margin:0 0 12px">สมัครงาน: ${escapeHtml(positionLabel)}</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
      ${rows.map(([k, v]) => `<tr><td style="color:#5e584d;white-space:nowrap">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
      <tr><td style="color:#5e584d">ภาษาเว็บ / Site language</td><td>${language}</td></tr>
    </table>
    <p style="color:#5e584d;margin:16px 0 4px">${LABELS.message}</p>
    <p style="white-space:pre-wrap;margin:0">${escapeHtml(values.message || "-")}</p>
    <p style="color:#5e584d;font-size:12px;margin-top:20px">${resume ? "Resume แนบมากับอีเมลนี้" : "ไม่ได้แนบ Resume"} · bkkcareer.online</p>
  `;
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), `${LABELS.message}:`, values.message || "-"].join("\n");

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"${company.name} Careers" <${user}>`,
      to: process.env.APPLY_TO_EMAIL || company.email,
      replyTo: `"${values.name.replace(/"/g, "")}" <${values.email}>`,
      subject: `[Apply] ${positionLabel} - ${values.name}`,
      text,
      html,
      attachments: resume
        ? [{ filename: resume.name, content: Buffer.from(await resume.arrayBuffer()), contentType: resume.type || undefined }]
        : undefined,
    });
  } catch (error) {
    console.error("[apply] send failed", error);
    return json({ error: "send_failed" }, 502);
  }

  return json({ ok: true }, 200);
}
