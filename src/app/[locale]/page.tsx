import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { i18n, type Locale } from "@/i18n/config";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import { HeroSection } from "@/components/sections/HeroSection";
import { InterludeSection } from "@/components/sections/InterludeSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioPreviewSection } from "@/components/sections/PortfolioPreviewSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

const isSupportedLocale = (value: string): value is Locale =>
  (i18n.locales as readonly string[]).includes(value);

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <JsonLd data={faqSchema(dict)} />
      <HeroSection dict={dict} locale={locale} />
      <InterludeSection dict={dict} />
      <ServicesSection dict={dict} locale={locale} />
      <PortfolioPreviewSection dict={dict} locale={locale} />
      <PricingSection dict={dict} locale={locale} />
      <FAQSection dict={dict} />
      <CTASection dict={dict} locale={locale} />
    </>
  );
}
