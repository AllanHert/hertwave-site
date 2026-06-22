import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fontDisplay,
  fontDisplayItalic,
  fontSans,
  fontMono,
} from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/analytics/CookieConsent";
import { DataLayerInit } from "@/components/analytics/DataLayerInit";
import {
  GoogleTagManager,
  GoogleTagManagerNoscript,
} from "@/components/analytics/GoogleTagManager";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { getDictionary } from "@/i18n/get-dictionary";
import { i18n, type Locale } from "@/i18n/config";
import "../globals.css";

const isSupportedLocale = (value: string): value is Locale =>
  (i18n.locales as readonly string[]).includes(value);

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = await getDictionary(locale);

  return {
    title: {
      default: dict.metadata.home.title,
      template: `%s | Hertwave`,
    },
    description: dict.metadata.home.description,
    metadataBase: new URL("https://hertwave.com"),
    icons: {
      icon: [
        { url: "/apple-touch-icon.png", type: "image/png" },
      ],
      shortcut: "/apple-touch-icon.png",
      apple: "/apple-touch-icon.png",
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "pt-BR": "/pt",
        en: "/en",
      },
    },
    openGraph: {
      title: dict.metadata.home.title,
      description: dict.metadata.home.description,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale === "pt" ? "pt-BR" : "en"}
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontDisplayItalic.variable} ${fontMono.variable} h-full antialiased`}
    >
      <head>
        <DataLayerInit />
        <JsonLd
          data={[organizationSchema(locale), websiteSchema(locale)]}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <GoogleTagManagerNoscript />
        <Header locale={locale} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} dict={dict} />
        <Suspense fallback={null}>
          <GoogleTagManager />
        </Suspense>
        <CookieConsent locale={locale} dict={dict} />
      </body>
    </html>
  );
}
