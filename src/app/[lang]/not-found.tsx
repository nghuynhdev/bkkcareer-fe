import { lang } from "next/root-params";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function NotFound() {
  const current = await lang();
  const locale = hasLocale(current) ? current : defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <Container className="flex flex-col items-start py-20 sm:py-28">
      <p className="font-serif text-7xl leading-none text-accent">404</p>
      <h1 className="mt-6 text-3xl font-bold text-ink sm:text-4xl">{dict.notFound.title}</h1>
      <p className="mt-3 max-w-md text-[17px] text-muted">{dict.notFound.body}</p>
      <LinkButton href={`/${locale}#jobs`} className="mt-8">
        {dict.notFound.cta}
      </LinkButton>
    </Container>
  );
}
