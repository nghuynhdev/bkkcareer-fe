"use client";

import { AlertCircle, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";
import { FileInput } from "@/components/ui/file-input";
import { Input } from "@/components/ui/input";
import { Select, type SelectOption } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { company } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import {
  APPLY_FIELDS,
  HONEYPOT,
  MAX_LENGTH,
  RESUME_ACCEPT,
  validateApply,
  validateResume,
  type ApplyErrors,
  type ApplyField,
  type ApplyValues,
} from "@/lib/apply";
import { fmt } from "@/lib/format";

type Status = "idle" | "sending" | "sent" | "error";

/** Fields in on-screen order, used to focus the first invalid one. */
const ORDER: (ApplyField | "resume")[] = ["name", "phone", "email", "position", "resume"];

type Props = {
  t: Dictionary["form"];
  ui: Dictionary["ui"];
  positions: SelectOption[];
  defaultPosition: string;
  locale: Locale;
  intlLocale: string;
};

const empty = (position: string): ApplyValues => ({
  name: "",
  phone: "",
  email: "",
  lineId: "",
  position,
  startDate: "",
  message: "",
});

/** Posts the application (and optional resume) to /api/apply, which emails HR. */
export function ApplyForm({ t, ui, positions, defaultPosition, locale, intlLocale }: Props) {
  const [values, setValues] = useState<ApplyValues>(() => empty(defaultPosition));
  const [resume, setResume] = useState<File | null>(null);
  const [errors, setErrors] = useState<ApplyErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const slugs = positions.map((p) => p.value);

  function check(v: ApplyValues, file: File | null): ApplyErrors {
    const e = validateApply(v, slugs);
    const fileError = validateResume(file);
    if (fileError) e.resume = fileError;
    return e;
  }

  function set(key: ApplyField, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (status !== "sending") setStatus("idle");
    if (submitted) setErrors(check(next, resume));
  }

  function setFile(file: File | null) {
    setResume(file);
    // A wrong file is reported right away rather than on submit.
    const fileError = validateResume(file);
    const base = submitted ? check(values, file) : { ...errors };
    delete base.resume;
    setErrors(fileError ? { ...base, resume: fileError } : base);
  }

  function focusFirst(errs: ApplyErrors) {
    const first = ORDER.find((k) => errs[k]);
    if (first) document.querySelector<HTMLElement>(`[data-field="${first}"] :is(input, button)`)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setSubmitted(true);
    const errs = check(values, resume);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirst(errs);

    const body = new FormData();
    for (const key of APPLY_FIELDS) body.set(key, values[key]);
    body.set("locale", locale);
    body.set(HONEYPOT, (e.currentTarget.elements.namedItem(HONEYPOT) as HTMLInputElement | null)?.value ?? "");
    if (resume) body.set("resume", resume);

    setStatus("sending");
    try {
      const res = await fetch("/api/apply", { method: "POST", body });
      if (res.status === 422) {
        const data = (await res.json().catch(() => ({}))) as { fields?: ApplyErrors };
        const serverErrors = data.fields ?? {};
        setErrors(serverErrors);
        setStatus("idle");
        return focusFirst(serverErrors);
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setValues(empty(values.position));
      setResume(null);
      setSubmitted(false);
    } catch {
      setStatus("error");
    }
  }

  const msg = (field: ApplyField | "resume") => {
    const code = errors[field];
    return code ? t.errors[code] : undefined;
  };
  const sending = status === "sending";

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-5" aria-busy={sending}>
      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div data-field="name" className="sm:col-span-2">
          <Field label={t.name} required error={msg("name")}>
            <Input autoComplete="name" maxLength={MAX_LENGTH.name} value={values.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
        </div>
        <div data-field="phone">
          <Field label={t.phone} required error={msg("phone")} hint={t.phoneHint}>
            <Input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={MAX_LENGTH.phone}
              value={values.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
          </Field>
        </div>
        <div data-field="email">
          <Field label={t.email} required error={msg("email")}>
            <Input
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={MAX_LENGTH.email}
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </Field>
        </div>
        <div data-field="position" className="sm:col-span-2">
          <Field label={t.position} required error={msg("position")}>
            <Select
              options={positions}
              value={values.position}
              onChange={(v) => set("position", v)}
              placeholder={t.positionPlaceholder}
              sheetTitle={t.position}
            />
          </Field>
        </div>
        <div data-field="resume" className="sm:col-span-2">
          <Field label={t.resume} optionalText={t.optional} error={msg("resume")}>
            <FileInput
              file={resume}
              onChange={setFile}
              accept={RESUME_ACCEPT}
              labels={{ choose: t.resumeChoose, types: t.resumeTypes, remove: t.resumeRemove }}
            />
          </Field>
        </div>
        <div data-field="startDate">
          <Field label={t.startDate} optionalText={t.optional}>
            <DatePicker
              value={values.startDate}
              onChange={(v) => set("startDate", v)}
              intlLocale={intlLocale}
              disablePast
              labels={{
                placeholder: t.startDatePlaceholder,
                prevMonth: ui.prevMonth,
                nextMonth: ui.nextMonth,
                today: ui.today,
                clear: ui.clear,
                sheetTitle: t.startDate,
              }}
            />
          </Field>
        </div>
        <div data-field="lineId">
          <Field label={t.lineId} optionalText={t.optional}>
            <Input
              autoCapitalize="none"
              spellCheck={false}
              maxLength={MAX_LENGTH.lineId}
              value={values.lineId}
              onChange={(e) => set("lineId", e.target.value)}
            />
          </Field>
        </div>
        <div data-field="message" className="sm:col-span-2">
          <Field label={t.message} optionalText={t.optional}>
            <Textarea
              placeholder={t.messagePlaceholder}
              maxLength={MAX_LENGTH.message}
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
            />
          </Field>
        </div>
      </div>

      <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto sm:justify-self-start">
        {sending ? <LoaderCircle className="size-[18px] animate-spin" aria-hidden /> : <Send className="size-[18px]" aria-hidden />}
        {sending ? t.sending : t.submit}
      </Button>

      <div aria-live="polite">
        {status === "sent" ? (
          <div role="status" className="flex gap-3 rounded-2xl border border-green/25 bg-green-soft p-4 text-green">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <p className="font-semibold">{t.sentTitle}</p>
              <p className="mt-0.5 text-[15px] leading-relaxed text-ink-soft">{t.sentBody}</p>
            </div>
          </div>
        ) : status === "error" ? (
          <div role="alert" className="flex gap-3 rounded-2xl border border-accent/30 bg-accent-soft p-4 text-accent-ink">
            <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <p className="font-semibold">{t.errorTitle}</p>
              <p className="mt-0.5 text-[15px] leading-relaxed text-ink-soft">{fmt(t.errorBody, { email: company.email })}</p>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
