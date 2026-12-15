import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/get-dictionary";

export function About({ dict }: { dict: Dictionary }) {
  const t = dict.about;
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-line py-14 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading id="about-title" title={t.heading} />
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink-soft text-pretty">
            {t.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">{t.pointsHeading}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {t.points.map((pt, i) => (
              <li key={pt.title} className="rounded-2xl border border-line bg-surface p-5">
                <span aria-hidden className="font-serif text-2xl leading-none text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-base font-semibold text-ink">{pt.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{pt.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
