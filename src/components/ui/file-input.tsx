"use client";

import { FileText, Paperclip, X } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useField } from "./field";

type Props = {
  file: File | null;
  onChange: (file: File | null) => void;
  accept?: string;
  labels: { choose: string; types: string; remove: string };
};

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/**
 * Single-file picker styled like the other controls. The native input stays in
 * the DOM (visually hidden) so the Field label, keyboard focus and screen readers work.
 */
export function FileInput({ file, onChange, accept, labels }: Props) {
  const field = useField();
  const inputRef = useRef<HTMLInputElement>(null);
  const invalid = field?.invalid;

  function clear() {
    onChange(null);
    if (inputRef.current) inputRef.current.value = "";
    inputRef.current?.focus();
  }

  return (
    <div>
      <input
        ref={inputRef}
        id={field?.id}
        type="file"
        accept={accept}
        aria-describedby={field?.describedBy}
        aria-invalid={invalid || undefined}
        className="peer sr-only"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
      {file ? (
        <div
          className={cn(
            "flex min-h-14 items-center gap-3 rounded-xl border bg-surface py-2 pr-1.5 pl-3.5 peer-focus-visible:ring-4 peer-focus-visible:ring-ink/10",
            invalid ? "border-accent" : "border-line",
          )}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper-deep text-ink">
            <FileText className="size-[18px]" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] font-medium text-ink">{file.name}</span>
            <span className="block text-sm text-muted">{formatSize(file.size)}</span>
          </span>
          <button
            type="button"
            onClick={clear}
            aria-label={labels.remove}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-paper-deep hover:text-ink"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border border-dashed bg-surface px-4 text-left transition-colors hover:border-ink/50 hover:bg-paper",
            "peer-focus-visible:border-ink peer-focus-visible:ring-4 peer-focus-visible:ring-ink/10",
            invalid ? "border-accent" : "border-ink/25",
          )}
        >
          <Paperclip className="size-5 shrink-0 text-muted" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-medium text-ink">{labels.choose}</span>
            <span className="block text-sm text-muted">{labels.types}</span>
          </span>
        </button>
      )}
    </div>
  );
}
