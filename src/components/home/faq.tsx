import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/get-dictionary";

/** Native <details> accordion: works without JS and its text stays crawlable. */
export function Faq({ dict }: { dict: Dictionary }) {
  const t = dict.faq;
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 py-14 sm:py-20">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading id="faq-title" title={t.heading} />
        <div className="divide-y divide-line border-y border-line">
          {t.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-ink sm:text-[17px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-200 group-open:rotate-45 group-open:border-ink"
                >
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="pb-5 pr-12 text-[15px] leading-relaxed text-muted sm:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
