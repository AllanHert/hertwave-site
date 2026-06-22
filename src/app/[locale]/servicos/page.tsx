import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { i18n, type Locale } from "@/i18n/config";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, servicesSchema } from "@/lib/schema";
import { ServicesHeroSection } from "@/components/sections/services/ServicesHeroSection";
import { ServicesShowcaseSection } from "@/components/sections/services/ServicesShowcaseSection";
import { ServiceFeaturesSection } from "@/components/sections/services/ServiceFeaturesSection";
import { ProcessSection } from "@/components/sections/services/ProcessSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { CTASection } from "@/components/sections/CTASection";
import { WavyBackground } from "@/components/ui/wavy-background";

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
    title: dict.metadata.services.title,
    description: dict.metadata.services.description,
    alternates: {
      canonical: `/${locale}/servicos`,
      languages: {
        "pt-BR": "/pt/servicos",
        en: "/en/servicos",
      },
    },
  };
}

export default async function ServicosPage({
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
          ...servicesSchema(dict, locale),
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: "" },
            { name: dict.nav.services, path: "/servicos" },
          ]),
        ]}
      />
    <WavyBackground
      backgroundFill="white"
      speed="slow"
      blur={14}
      waveOpacity={0.3}
      waveWidth={60}
      containerClassName="overflow-visible"
    >
      <ServicesHeroSection dict={dict} locale={locale} />
      <ServicesShowcaseSection dict={dict} />
      <ServiceFeaturesSection dict={dict} locale={locale} />
      <ProcessSection dict={dict} />
      <PricingSection dict={dict} locale={locale} />
      <CTASection dict={dict} locale={locale} />
    </WavyBackground>
    </>
  );
}
