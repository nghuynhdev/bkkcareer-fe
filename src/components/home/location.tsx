import { MapPin, Navigation } from "lucide-react";
import { ContactList } from "@/components/jobs/contact-card";
import { AnchorButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/site";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Location({ dict }: { dict: Dictionary }) {
  const t = dict.location;
  return (
    <section id="contact" aria-labelledby="location-title" className="scroll-mt-20 border-t border-line py-14 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="location-title" title={t.heading} />
          <div className="mt-6 flex gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
              <MapPin className="size-5" aria-hidden />
            </span>
            <address className="text-[17px] not-italic leading-relaxed text-ink">
              {t.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="mt-1 block text-[15px] font-medium text-accent-ink">{t.landmark}</span>
            </address>
          </div>
          <AnchorButton href={company.mapsUrl} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-6 w-full sm:w-auto">
            <Navigation className="size-[18px]" aria-hidden />
            {t.map}
          </AnchorButton>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-ink">{dict.job.contactHeading}</h3>
          <p className="mt-1 text-[15px] text-muted">{dict.job.contactLead}</p>
          <div className="mt-4">
            <ContactList dict={dict} />
          </div>
        </div>
      </Container>
    </section>
  );
}
