"use client";

import { Check, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { controlClass, useField } from "./field";
import { PopoverSheet } from "./popover-sheet";

export type SelectOption = { value: string; label: string; hint?: string };

type Props = {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Submitted with forms through a hidden input. */
  name?: string;
  /** Accessible name when the Select is not inside a <Field>. */
  ariaLabel?: string;
  /** Heading of the mobile bottom sheet. Defaults to ariaLabel. */
  sheetTitle?: string;
  leading?: ReactNode;
  className?: string;
};

/**
 * Custom single-select (WAI-ARIA "select-only combobox").
 * Focus stays on the trigger; arrows move the active option, Enter/Space picks,
 * Esc closes, typing jumps to the first option that starts with the letters.
 */
export function Select({ options, value, onChange, placeholder, name, ariaLabel, sheetTitle, leading, className }: Props) {
  const field = useField();
  const uid = useId();
  const listId = `${uid}-list`;
  const valueId = `${uid}-value`;
  const optionId = useCallback((i: number) => `${uid}-opt-${i}`, [uid]);

  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const typeahead = useRef({ text: "", timer: 0 });

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  const close = useCallback(() => setOpen(false), []);

  function openAt(index: number) {
    setActive(Math.max(0, Math.min(options.length - 1, index)));
    setOpen(true);
  }

  function pick(i: number) {
    const opt = options[i];
    if (opt) onChange(opt.value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
  }, [open, active, optionId]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openAt(selectedIndex >= 0 ? selectedIndex : e.key === "ArrowUp" ? last : 0);
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((a) => Math.min(last, a + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        pick(active);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
          const t = typeahead.current;
          window.clearTimeout(t.timer);
          t.text += e.key.toLowerCase();
          t.timer = window.setTimeout(() => (t.text = ""), 600);
          const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
          if (hit >= 0) setActive(hit);
        }
    }
  }

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        id={field?.id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-labelledby={field ? `${field.labelId} ${valueId}` : undefined}
        aria-label={field ? undefined : ariaLabel}
        aria-describedby={field?.describedBy}
        aria-invalid={field?.invalid || undefined}
        onClick={() => (open ? setOpen(false) : openAt(selectedIndex >= 0 ? selectedIndex : 0))}
        onKeyDown={onKeyDown}
        className={controlClass(
          field?.invalid,
          cn("flex cursor-pointer items-center gap-3 text-left", open && "border-ink ring-4 ring-ink/10"),
        )}
      >
        {leading ? <span className="hidden shrink-0 text-muted min-[420px]:inline-flex [&>svg]:size-5">{leading}</span> : null}
        <span id={valueId} className={cn("min-w-0 flex-1 truncate", !selected && "text-muted/80")}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          aria-hidden
          className={cn("size-5 shrink-0 text-muted transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {name ? <input type="hidden" name={name} value={value} /> : null}

      <PopoverSheet open={open} onClose={close} containerRef={containerRef} title={sheetTitle ?? ariaLabel}>
        <ul id={listId} role="listbox" aria-label={sheetTitle ?? ariaLabel} className="flex flex-col gap-0.5">
          {options.map((opt, i) => {
            const isSelected = opt.value === value;
            return (
              <li
                key={opt.value}
                id={optionId(i)}
                role="option"
                aria-selected={isSelected}
                onPointerMove={() => setActive(i)}
                onClick={() => pick(i)}
                className={cn(
                  "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-base sm:min-h-11 sm:text-[15px]",
                  i === active ? "bg-paper-deep" : "",
                  isSelected ? "font-semibold text-ink" : "text-ink-soft",
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="block">{opt.label}</span>
                  {opt.hint ? <span className="block text-sm font-normal text-muted">{opt.hint}</span> : null}
                </span>
                <Check aria-hidden className={cn("size-5 shrink-0 text-accent", !isSelected && "invisible")} />
              </li>
            );
          })}
        </ul>
      </PopoverSheet>
    </div>
  );
}
