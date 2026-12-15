"use client";

import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { controlClass, useField } from "./field";

type Props = Omit<ComponentProps<"input">, "size"> & {
  leading?: ReactNode;
  /** Shows a clear button when there is a value. */
  onClear?: () => void;
  clearLabel?: string;
};

export function Input({ leading, onClear, clearLabel = "Clear", className, id, ...props }: Props) {
  const field = useField();
  const hasValue = props.value !== undefined && props.value !== "";

  return (
    <div className="relative">
      {leading ? (
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted [&>svg]:size-5">
          {leading}
        </span>
      ) : null}
      <input
        id={id ?? field?.id}
        aria-invalid={field?.invalid || undefined}
        aria-describedby={field?.describedBy}
        aria-required={field?.required || undefined}
        className={controlClass(field?.invalid, cn(leading ? "pl-12" : undefined, onClear && hasValue ? "pr-12" : undefined, className))}
        {...props}
      />
      {onClear && hasValue ? (
        <button
          type="button"
          onClick={onClear}
          aria-label={clearLabel}
          className="absolute inset-y-0 right-1 my-auto flex size-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
        >
          <X className="size-4.5" aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
