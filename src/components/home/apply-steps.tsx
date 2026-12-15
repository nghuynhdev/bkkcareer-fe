import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/get-dictionary";

export function ApplySteps({ dict }: { dict: Dictionary }) {
  const t = dict.steps;
  return (
    <section id="apply-steps" aria-labelledby="steps-title" className="scroll-mt-20 bg-paper-deep py-14 sm:py-20">
      <Container>
        <SectionHeading id="steps-title" title={t.heading} />
        <ol className="mt-8 grid gap-0 md:grid-cols-3 md:gap-6">
          {t.items.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 pb-8 last:pb-0 md:block md:pb-0">
              {/* mobile: vertical line joining the step numbers */}
              {i < t.items.length - 1 ? (
                <span aria-hidden className="absolute top-12 bottom-1 left-[1.375rem] w-px bg-ink/15 md:hidden" />
              ) : null}
              <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-xl text-paper">
                {i + 1}
              </span>
              <div className="pt-1.5 md:pt-5">
                <p className="text-lg font-semibold text-ink">{step.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
