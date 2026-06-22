import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Portfolio3DCarouselClient } from "@/components/sections/portfolio/Portfolio3DCarouselClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { getDictionary } from "@/i18n/get-dictionary";
import { i18n, type Locale } from "@/i18n/config";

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
    title: dict.metadata.portfolio.title,
    description: dict.metadata.portfolio.description,
    alternates: {
      canonical: `/${locale}/portfolio`,
      languages: {
        "pt-BR": "/pt/portfolio",
        en: "/en/portfolio",
      },
    },
  };
}

export default async function PortfolioPage({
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
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.portfolio, path: "/portfolio" },
        ])}
      />
      <section className="pb-0 pt-10 md:pb-0 md:pt-12">
        <Container>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            {dict.portfolio.heading}{" "}
            <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
              {dict.portfolio.headingHighlight}
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {dict.portfolio.subheading}
          </p>
        </Container>
      </section>

      <Portfolio3DCarouselClient dict={dict} />

      <div className="h-24 md:h-32" aria-hidden />
    </>
  );
}
