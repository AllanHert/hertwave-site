import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { i18n, type Locale } from "@/i18n/config";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, personSchema } from "@/lib/schema";
import { AboutHeroSection } from "@/components/sections/AboutHeroSection";
import { AboutStatsSection } from "@/components/sections/AboutStatsSection";
import { AboutProcessSection } from "@/components/sections/AboutProcessSection";
import { AboutDifferentialsSection } from "@/components/sections/AboutDifferentialsSection";
import { CTASection } from "@/components/sections/CTASection";

const isSupportedLocale = (value: string): value is Locale =>
  (i18n.locales as readonly string[]).includes(value);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.metadata.about.title,
    description: dict.metadata.about.description,
    alternates: {
      canonical: `/${locale}/sobre`,
      languages: {
        "pt-BR": "/pt/sobre",
        en: "/en/sobre",
      },
    },
  };
}

export default async function SobrePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <JsonLd
        data={[
          personSchema(locale),
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: "" },
            { name: dict.nav.about, path: "/sobre" },
          ]),
        ]}
      />
      <AboutHeroSection dict={dict} locale={locale} />
      <AboutStatsSection dict={dict} />
      <AboutProcessSection dict={dict} />
      <AboutDifferentialsSection dict={dict} />
      <CTASection dict={dict} locale={locale} />
    </>
  );
}
