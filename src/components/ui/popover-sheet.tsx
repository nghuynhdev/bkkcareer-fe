"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Element that contains both the trigger and this panel; clicks inside it don't close. */
  containerRef: RefObject<HTMLElement | null>;
  /** Shown as the sheet header on mobile. */
  title?: string;
  align?: "start" | "end";
  className?: string;
  children: ReactNode;
};

const MOBILE = "(max-width: 639px)";

/**
 * Shared floating panel for Select, DatePicker and the language menu.
 * Mobile (<640px): bottom sheet with backdrop, safe-area padding, scroll lock.
 * Desktop: popover anchored under the trigger.
 *
 * On mobile the sheet is portaled to <body>: an ancestor with backdrop-filter or
 * transform (the sticky header has one) would otherwise become the containing
 * block for `position: fixed` and pin the sheet to that ancestor instead of the viewport.
 */
export function PopoverSheet({ open, onClose, containerRef, title, align = "start", className, children }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: PointerEvent) {
      const target = e.target as Node;
      if (!containerRef.current?.contains(target) && !panelRef.current?.contains(target)) onClose();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);

    const lock = window.matchMedia(MOBILE).matches;
    const prev = document.body.style.overflow;
    if (lock) document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
      if (lock) document.body.style.overflow = prev;
    };
  }, [open, onClose, containerRef]);

  if (!open) return null;

  // Only rendered after a user opens it, so reading matchMedia here never runs during SSR/hydration.
  const mobile = window.matchMedia(MOBILE).matches;

  const sheet = (
    <>
      <div aria-hidden className="fixed inset-0 z-40 animate-fade-in bg-ink/45 sm:hidden" />
      <div
        ref={panelRef}
        className={cn(
          // mobile: bottom sheet
          "fixed inset-x-0 bottom-0 z-50 flex max-h-[82dvh] animate-sheet-up flex-col rounded-t-3xl bg-surface pb-[max(env(safe-area-inset-bottom),12px)] shadow-[0_-8px_30px_rgba(22,20,15,0.18)]",
          // desktop: anchored popover
          "sm:absolute sm:inset-x-auto sm:bottom-auto sm:top-[calc(100%+6px)] sm:max-h-96 sm:min-w-full sm:animate-pop-in sm:rounded-2xl sm:border sm:border-line sm:pb-0 sm:shadow-[0_12px_32px_rgba(22,20,15,0.12)]",
          align === "end" ? "sm:right-0" : "sm:left-0",
          className,
        )}
      >
        <div className="flex shrink-0 flex-col items-center px-5 pt-2.5 sm:hidden">
          <span aria-hidden className="h-1.5 w-10 rounded-full bg-line" />
          {title ? <p className="mt-3 w-full text-base font-semibold text-ink">{title}</p> : null}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 sm:p-1.5">{children}</div>
      </div>
    </>
  );

  return mobile ? createPortal(sheet, document.body) : sheet;
}
