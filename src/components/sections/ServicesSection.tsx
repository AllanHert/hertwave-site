import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Grain } from "@/components/shared/Grain";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const SERVICE_ANCHORS = [
  "#web-design",
  "#desenvolvimento",
  "#branding",
  "#estrategia",
] as const;

interface ServicesSectionProps {
  dict: Dictionary;
  locale: Locale;
}

// Teaser ENXUTO (intencional): o "uau" (campo cinetico WebGL) migrou pra
// /servicos. Aqui e overview compacto, sem canvas, sem deliverables: os 4
// servicos em linhas + link "Ver todos os servicos". Server Component (sem JS).
export const ServicesSection = ({ dict, locale }: ServicesSectionProps) => {
  const items = dict.services.items;

  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-24">
      <Grain className="opacity-[0.04] mix-blend-multiply" />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <SectionLabel index={1}>{dict.services.badge}</SectionLabel>
            <h2 className="mt-6 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {dict.services.heading}
            </h2>
          </div>
          <Link
            href={`/${locale}/servicos`}
            className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-brand-ink"
          >
            {dict.services.viewAll}
            <ArrowRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>

        <div className="mt-12 border-t border-border md:mt-14">
          {items.map((item, i) => (
            <Link
              key={item.title}
              href={`/${locale}/servicos${SERVICE_ANCHORS[i]}`}
              className="group flex items-center gap-5 border-b border-border py-6 md:gap-8 md:py-7"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-brand-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-brand-ink md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <ArrowUpRight
                className="size-5 shrink-0 text-muted-foreground/40 transition-colors duration-300 group-hover:text-brand-primary"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
};
