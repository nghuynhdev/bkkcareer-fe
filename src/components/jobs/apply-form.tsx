"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, type SelectOption } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { company } from "@/data/site";
import type { Dictionary } from "@/i18n/get-dictionary";
import { fmt } from "@/lib/format";

type Values = {
  name: string;
  phone: string;
  email: string;
  lineId: string;
  position: string;
  startDate: string;
  message: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?\d{9,13}$/;
const ORDER: (keyof Values)[] = ["name", "phone", "email", "position"];

function validate(v: Values, t: Dictionary["form"]): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = t.errors.required;
  const phone = v.phone.replace(/[\s()-]/g, "");
  if (!phone) e.phone = t.errors.required;
  else if (!PHONE.test(phone)) e.phone = t.errors.phone;
  if (!v.email.trim()) e.email = t.errors.required;
  else if (!EMAIL.test(v.email.trim())) e.email = t.errors.email;
  if (!v.position) e.position = t.errors.position;
  return e;
}

type Props = {
  t: Dictionary["form"];
  ui: Dictionary["ui"];
  positions: SelectOption[];
  defaultPosition: string;
  intlLocale: string;
};

/**
 * Collects the basics and opens the visitor's email app with a ready message
 * to HR (no backend yet). When bkkcareer-be-cms has an endpoint, post the
 * same Values object there instead of building a mailto link.
 */
export function ApplyForm({ t, ui, positions, defaultPosition, intlLocale }: Props) {
  const [values, setValues] = useState<Values>({
    name: "",
    phone: "",
    email: "",
    lineId: "",
    position: defaultPosition,
    startDate: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (submitted) setErrors(validate(next, t));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(values, t);
    setErrors(errs);
    const firstBad = ORDER.find((k) => errs[k]);
    if (firstBad) {
      document.querySelector<HTMLElement>(`[data-field="${firstBad}"] :is(input, button)`)?.focus();
      return;
    }

    const positionLabel = positions.find((p) => p.value === values.position)?.label ?? values.position;
    const L = t.mailLabels;
    const startDate = values.startDate
      ? new Intl.DateTimeFormat(intlLocale, { dateStyle: "long" }).format(new Date(`${values.startDate}T12:00:00`))
      : "-";
    const body = [
      `${L.position}: ${positionLabel}`,
      `${L.name}: ${values.name.trim()}`,
      `${L.phone}: ${values.phone.trim()}`,
      `${L.email}: ${values.email.trim()}`,
      `${L.lineId}: ${values.lineId.trim() || "-"}`,
      `${L.startDate}: ${startDate}`,
      "",
      `${L.message}:`,
      values.message.trim() || "-",
    ].join("\n");

    const subject = fmt(t.mailSubject, { position: positionLabel });
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div data-field="name" className="sm:col-span-2">
          <Field label={t.name} required error={errors.name}>
            <Input autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
        </div>
        <div data-field="phone">
          <Field label={t.phone} required error={errors.phone} hint={t.phoneHint}>
            <Input type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} />
          </Field>
        </div>
        <div data-field="email">
          <Field label={t.email} required error={errors.email}>
            <Input
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </Field>
        </div>
        <div data-field="position" className="sm:col-span-2">
          <Field label={t.position} required error={errors.position}>
            <Select
              options={positions}
              value={values.position}
              onChange={(v) => set("position", v)}
              placeholder={t.positionPlaceholder}
              sheetTitle={t.position}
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
            <Input autoCapitalize="none" spellCheck={false} value={values.lineId} onChange={(e) => set("lineId", e.target.value)} />
          </Field>
        </div>
        <div data-field="message" className="sm:col-span-2">
          <Field label={t.message} optionalText={t.optional}>
            <Textarea placeholder={t.messagePlaceholder} value={values.message} onChange={(e) => set("message", e.target.value)} />
          </Field>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto sm:justify-self-start">
        <Send className="size-[18px]" aria-hidden />
        {t.submit}
      </Button>

      {sent ? (
        <div role="status" className="flex gap-3 rounded-2xl border border-green/25 bg-green-soft p-4 text-green">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">{t.sentTitle}</p>
            <p className="mt-0.5 text-[15px] leading-relaxed text-ink-soft">{fmt(t.sentBody, { email: company.email })}</p>
          </div>
        </div>
      ) : null}
    </form>
  );
}
