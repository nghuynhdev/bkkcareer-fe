import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "green" | "ink";

const tones: Record<Tone, string> = {
  neutral: "bg-paper-deep text-ink-soft",
  accent: "bg-accent-soft text-accent-ink",
  green: "bg-green-soft text-green",
  ink: "bg-ink text-paper",
};

export function Badge({ tone = "neutral", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[13px] font-medium leading-none", tones[tone], className)}>
      {children}
    </span>
  );
}
