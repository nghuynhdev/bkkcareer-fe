import { cn } from "@/lib/cn";

export function SectionHeading({ id, title, sub, className }: { id?: string; title: string; sub?: string; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 id={id} className="text-[1.75rem] font-bold leading-tight tracking-tight text-ink text-balance sm:text-4xl">
        {title}
      </h2>
      {sub ? <p className="mt-3 text-base leading-relaxed text-muted sm:text-[17px]">{sub}</p> : null}
    </div>
  );
}
