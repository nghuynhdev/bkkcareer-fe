"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { controlClass, useField } from "./field";

export function Textarea({ className, id, rows = 4, ...props }: ComponentProps<"textarea">) {
  const field = useField();
  return (
    <textarea
      id={id ?? field?.id}
      rows={rows}
      aria-invalid={field?.invalid || undefined}
      aria-describedby={field?.describedBy}
      className={controlClass(field?.invalid, cn("resize-y py-3 leading-relaxed", className))}
      {...props}
    />
  );
}
