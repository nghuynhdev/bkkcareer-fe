"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

type Props = {
  value: string;
  /** What is being copied, for screen readers ("WeChat ID"). */
  label: string;
  copyText: string;
  copiedText: string;
};

export function CopyButton({ value, label, copyText, copiedText }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the ID is visible on screen, the user can copy it by hand.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${copyText} ${label}`}
      className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink"
    >
      {copied ? <Check className="size-4 text-green" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span aria-live="polite">{copied ? copiedText : copyText}</span>
    </button>
  );
}
