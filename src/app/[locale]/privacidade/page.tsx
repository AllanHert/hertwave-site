import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/sections/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { getDictionary } from "@/i18n/get-dictionary";
import { legal } from "@/content/legal";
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
  const doc = legal[locale].privacy;
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: `/${locale}/privacidade`,
      languages: { "pt-BR": "/pt/privacidade", en: "/en/privacidade" },
    },
  };
}

export default async function PrivacidadePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const doc = legal[locale].privacy;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: "" },
          { name: doc.title, path: "/privacidade" },
        ])}
      />
      <LegalPage
        doc={doc}
        updatedLabel={locale === "pt" ? "Última atualização" : "Last updated"}
      />
    </>
  );
}
