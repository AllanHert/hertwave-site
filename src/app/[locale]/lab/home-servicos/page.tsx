import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { i18n, type Locale } from "@/i18n/config";
import { Container } from "@/components/layout/Container";
import { ServicesSpread } from "@/components/sections/lab/ServicesSpread";
import { ServicesMarquee } from "@/components/sections/lab/ServicesMarquee";
import { ServicesZigzag } from "@/components/sections/lab/ServicesZigzag";

export const metadata: Metadata = {
  title: "Lab / Home Servicos",
  robots: { index: false, follow: false },
};

const isSupportedLocale = (value: string): value is Locale =>
  (i18n.locales as readonly string[]).includes(value);

const DIRECTIONS = [
  { id: "a", label: "Direção A", name: "Spread de revista (assimétrico)" },
  { id: "b", label: "Direção B", name: "Marquee de frequência (cinético)" },
  { id: "c", label: "Direção C", name: "Blocos em ziguezague" },
] as const;

const LabHeader = ({ id, label, name }: (typeof DIRECTIONS)[number]) => (
  <Container className="border-b border-border py-6">
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.22em]">
      <span className="text-brand-ink">[{id.toUpperCase()}]</span>
      <span className="text-foreground">{label}</span>
      <span className="text-muted-foreground/70">{name}</span>
    </div>
  </Container>
);

export default async function LabHomeServicosPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ v?: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const { v } = await searchParams;
  const only = typeof v === "string" ? v.toLowerCase() : null;
  const show = (id: string) => only === null || only === id;

  return (
    <main className="bg-background">
      <Container className="sticky top-0 z-50 flex items-center gap-5 border-b border-border bg-background/90 py-4 backdrop-blur">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-brand-ink">
          Lab / Serviços (home)
        </span>
        <nav className="flex gap-4 font-mono text-xs uppercase tracking-[0.18em]">
          {DIRECTIONS.map((d) => (
            <a key={d.id} href={`#${d.id}`} className="text-muted-foreground hover:text-foreground">
              {d.id.toUpperCase()}
            </a>
          ))}
          <a href="?" className="text-muted-foreground hover:text-foreground">
            todas
          </a>
        </nav>
      </Container>

      {show("a") && (
        <div id="a">
          <LabHeader {...DIRECTIONS[0]} />
          <ServicesSpread dict={dict} locale={locale} />
        </div>
      )}
      {show("b") && (
        <div id="b">
          <LabHeader {...DIRECTIONS[1]} />
          <ServicesMarquee dict={dict} locale={locale} />
        </div>
      )}
      {show("c") && (
        <div id="c">
          <LabHeader {...DIRECTIONS[2]} />
          <ServicesZigzag dict={dict} locale={locale} />
        </div>
      )}
    </main>
  );
}
