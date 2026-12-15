"use client";

import { createContext, useContext, useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type FieldCtx = { id: string; labelId: string; describedBy?: string; invalid: boolean; required: boolean };

const FieldContext = createContext<FieldCtx | null>(null);

/** Read by Input / Textarea / Select / DatePicker to wire label, hint and error. */
export function useField() {
  return useContext(FieldContext);
}

type Props = {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optionalText?: string;
  className?: string;
  children: ReactNode;
};

export function Field({ label, hint, error, required = false, optionalText, className, children }: Props) {
  const id = useId();
  const labelId = `${id}-label`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <FieldContext.Provider value={{ id, labelId, describedBy, invalid: Boolean(error), required }}>
      <div className={cn("flex flex-col gap-1.5", className)}>
        <label htmlFor={id} id={labelId} className="text-[15px] font-medium text-ink">
          {label}
          {required ? (
            <span aria-hidden className="ml-0.5 text-accent">
              *
            </span>
          ) : optionalText ? (
            <span className="ml-1.5 text-sm font-normal text-muted">({optionalText})</span>
          ) : null}
        </label>
        {children}
        {error ? (
          <p id={errorId} className="text-sm font-medium text-accent-ink">
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-sm text-muted">
            {hint}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}

/** Shared look for every text-like control and select trigger. 16px text avoids iOS zoom. */
export function controlClass(invalid?: boolean, className?: string) {
  return cn(
    "w-full min-h-12 rounded-xl border bg-surface px-4 text-base text-ink placeholder:text-muted/80",
    "transition-[border-color,box-shadow] duration-150",
    "focus:outline-none focus-visible:outline-none focus:border-ink focus:ring-4 focus:ring-ink/10",
    invalid ? "border-accent ring-4 ring-accent/10" : "border-line hover:border-ink/40",
    className,
  );
}
