import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai, Instrument_Serif } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { LocalePreference } from "@/components/layout/locale-preference";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/ui/json-ld";
import { SITE_URL, company } from "@/data/site";
import { hasLocale, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fmt } from "@/lib/format";
import { getJobs } from "@/lib/jobs";
import { openGraphLocale, organizationJsonLd } from "@/lib/seo";

const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const jobs = await getJobs(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.homeTitle, template: dict.meta.titleTemplate },
    description: fmt(dict.meta.homeDescription, { count: jobs.length }),
    applicationName: `${company.name} Careers`,
    openGraph: { type: "website", siteName: `${company.name} Careers`, ...openGraphLocale(lang) },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#f6f2ea",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const skipText = { th: "ข้ามไปยังเนื้อหา", en: "Skip to content", zh: "跳到主要内容", vi: "Bỏ qua đến nội dung" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, jobs] = await Promise.all([getDictionary(lang), getJobs(lang)]);

  return (
    <html lang={localeMeta[lang].htmlLang} className={`${plexThai.variable} ${instrument.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {skipText[lang]}
        </a>
        <JsonLd data={organizationJsonLd()} />
        <LocalePreference />
        <SiteHeader locale={lang} dict={dict} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={lang} dict={dict} jobs={jobs} />
      </body>
    </html>
  );
}
