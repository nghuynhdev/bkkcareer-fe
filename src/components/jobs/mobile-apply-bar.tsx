"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Sticky bottom bar on phones: pay + apply button, always one thumb away.
 * Hides itself while the application form is on screen.
 */
export function MobileApplyBar({ targetId, salary, unit, cta }: { targetId: string; salary: string; unit: string; cta: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { rootMargin: "0px 0px -20% 0px" });
    io.observe(target);
    return () => io.disconnect();
  }, [targetId]);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 pt-3 pb-[max(env(safe-area-inset-bottom),12px)] backdrop-blur-sm transition-transform duration-300 lg:hidden",
        hidden && "translate-y-full",
      )}
      inert={hidden || undefined}
    >
      <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
        <p className="min-w-0 leading-tight">
          <span className="block truncate text-lg font-semibold tabular-nums text-accent-ink">{salary}</span>
          <span className="text-sm text-muted">{unit}</span>
        </p>
        <a
          href={`#${targetId}`}
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-accent px-6 text-base font-semibold text-white transition-colors hover:bg-accent-ink"
        >
          {cta}
        </a>
      </div>
    </div>
  );
}
