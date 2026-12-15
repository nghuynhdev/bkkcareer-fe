"use client";

import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { toIsoDate } from "@/lib/format";
import { controlClass, useField } from "./field";
import { PopoverSheet } from "./popover-sheet";

type Labels = {
  placeholder: string;
  prevMonth: string;
  nextMonth: string;
  today: string;
  clear: string;
  sheetTitle?: string;
};

type Props = {
  /** "YYYY-MM-DD" or "" */
  value: string;
  onChange: (value: string) => void;
  /** BCP 47 locale for month/weekday names, e.g. "th-TH" (Buddhist year). */
  intlLocale: string;
  labels: Labels;
  /** Disallow days before today (read on the client when the calendar opens). */
  disablePast?: boolean;
  name?: string;
};

function parseIso(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
}
function addDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
}
function addMonths(d: Date, n: number) {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1, 12);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), lastDay), 12);
}
function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
}
function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
/** Monday-first weekday index 0..6 */
function weekday(d: Date) {
  return (d.getDay() + 6) % 7;
}

/**
 * Custom date picker. Calendar grid with roving focus:
 * arrows move by day/week, Home/End to week edges, PageUp/PageDown by month
 * (Shift for year), Enter/Space selects, Esc closes and returns focus.
 */
export function DatePicker({ value, onChange, intlLocale, labels, disablePast = false, name }: Props) {
  const field = useField();
  const uid = useId();
  const valueId = `${uid}-value`;
  const headingId = `${uid}-heading`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);
  // Placeholder until the calendar opens; the real "today" is read in openPicker,
  // never during render, so prerendered HTML stays stable.
  const [focusDate, setFocusDate] = useState<Date>(() => (value ? parseIso(value) : new Date(2000, 0, 1, 12)));
  const [today, setToday] = useState<Date | undefined>(undefined);

  const minDate = disablePast ? today : undefined;
  const selected = value ? parseIso(value) : undefined;

  const fmtLong = useMemo(() => new Intl.DateTimeFormat(intlLocale, { dateStyle: "long" }), [intlLocale]);
  const fmtMonth = useMemo(() => new Intl.DateTimeFormat(intlLocale, { month: "long", year: "numeric" }), [intlLocale]);
  const weekdays = useMemo(() => {
    const short = new Intl.DateTimeFormat(intlLocale, { weekday: "short" });
    const long = new Intl.DateTimeFormat(intlLocale, { weekday: "long" });
    // 2024-01-01 is a Monday
    return Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i, 12)).map((d) => ({
      short: short.format(d),
      long: long.format(d),
    }));
  }, [intlLocale]);

  const monthStart = new Date(focusDate.getFullYear(), focusDate.getMonth(), 1, 12);
  const gridStart = addDays(monthStart, -weekday(monthStart));
  const days = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));

  const isDisabled = (d: Date) => Boolean(minDate && d < minDate);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  function openPicker() {
    const now = startOfDay(new Date());
    setToday(now);
    setFocusDate(selected && !(disablePast && selected < now) ? selected : now);
    setOpen(true);
  }

  function select(d: Date) {
    if (isDisabled(d)) return;
    onChange(toIsoDate(d));
    close();
  }

  // Move DOM focus to the focused day whenever it changes while open.
  useEffect(() => {
    if (!open) return;
    const el = gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${toIsoDate(focusDate)}"]`);
    el?.focus({ preventScroll: true });
  }, [open, focusDate]);

  function onGridKey(e: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focusDate, -1),
      ArrowRight: () => addDays(focusDate, 1),
      ArrowUp: () => addDays(focusDate, -7),
      ArrowDown: () => addDays(focusDate, 7),
      Home: () => addDays(focusDate, -weekday(focusDate)),
      End: () => addDays(focusDate, 6 - weekday(focusDate)),
      PageUp: () => addMonths(focusDate, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focusDate, e.shiftKey ? 12 : 1),
    };
    const move = moves[e.key];
    if (move) {
      e.preventDefault();
      setFocusDate(move());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select(focusDate);
    }
  }

  const canGoPrev = !minDate || monthStart > new Date(minDate.getFullYear(), minDate.getMonth(), 1, 12);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        id={field?.id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={field ? `${field.labelId} ${valueId}` : undefined}
        aria-describedby={field?.describedBy}
        onClick={() => (open ? close() : openPicker())}
        className={controlClass(field?.invalid, cn("flex cursor-pointer items-center gap-3 text-left", open && "border-ink ring-4 ring-ink/10"))}
      >
        <span id={valueId} className={cn("min-w-0 flex-1 truncate", !selected && "text-muted/80")}>
          {selected ? fmtLong.format(selected) : labels.placeholder}
        </span>
        <CalendarDays aria-hidden className="size-5 shrink-0 text-muted" />
      </button>

      {name ? <input type="hidden" name={name} value={value} /> : null}

      <PopoverSheet open={open} onClose={close} containerRef={containerRef} title={labels.sheetTitle} className="sm:w-[22rem]">
        <div role="dialog" aria-modal="false" aria-labelledby={headingId} className="px-1 pb-1 sm:p-2">
          <div className="mb-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setFocusDate(addMonths(focusDate, -1))}
              disabled={!canGoPrev}
              aria-label={labels.prevMonth}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-paper-deep disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <p id={headingId} aria-live="polite" className="text-base font-semibold text-ink">
              {fmtMonth.format(monthStart)}
            </p>
            <button
              type="button"
              onClick={() => setFocusDate(addMonths(focusDate, 1))}
              aria-label={labels.nextMonth}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-paper-deep"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>

          <div role="grid" aria-labelledby={headingId} ref={gridRef} onKeyDown={onGridKey}>
            <div role="row" className="grid grid-cols-7">
              {weekdays.map((w) => (
                <span key={w.long} role="columnheader" aria-label={w.long} className="py-1.5 text-center text-xs font-medium text-muted">
                  {w.short}
                </span>
              ))}
            </div>
            {Array.from({ length: 6 }, (_, row) => (
              <div role="row" key={row} className="grid grid-cols-7">
                {days.slice(row * 7, row * 7 + 7).map((d) => {
                  const iso = toIsoDate(d);
                  const outside = d.getMonth() !== monthStart.getMonth();
                  const disabled = isDisabled(d);
                  const isSel = selected ? sameDay(d, selected) : false;
                  const isToday = today ? sameDay(d, today) : false;
                  const isFocus = sameDay(d, focusDate);
                  return (
                    <div role="gridcell" key={iso} aria-selected={isSel} className="flex items-center justify-center p-0.5">
                      <button
                        type="button"
                        data-date={iso}
                        tabIndex={isFocus ? 0 : -1}
                        aria-label={fmtLong.format(d)}
                        aria-current={isToday ? "date" : undefined}
                        aria-disabled={disabled || undefined}
                        onClick={() => select(d)}
                        className={cn(
                          "flex aspect-square w-full max-w-12 cursor-pointer items-center justify-center rounded-full text-[15px] tabular-nums transition-colors",
                          outside && !isSel && "text-muted/60",
                          !outside && !isSel && "text-ink",
                          disabled && "cursor-not-allowed text-muted/35 line-through decoration-1",
                          !disabled && !isSel && "hover:bg-paper-deep",
                          isSel && "bg-accent font-semibold text-white",
                          isToday && !isSel && "font-semibold underline decoration-accent decoration-2 underline-offset-4",
                        )}
                      >
                        {d.getDate()}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
            <button
              type="button"
              onClick={() => {
                onChange("");
                close();
              }}
              className="min-h-11 cursor-pointer rounded-full px-4 text-[15px] font-medium text-muted transition-colors hover:text-ink"
            >
              {labels.clear}
            </button>
            <button
              type="button"
              onClick={() => select(today ?? startOfDay(new Date()))}
              className="min-h-11 cursor-pointer rounded-full px-4 text-[15px] font-semibold text-accent-ink transition-colors hover:bg-accent-soft"
            >
              {labels.today}
            </button>
          </div>
        </div>
      </PopoverSheet>
    </div>
  );
}
