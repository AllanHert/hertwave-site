import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Grain } from "@/components/shared/Grain";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const ANCHORS = ["#web-design", "#desenvolvimento", "#branding", "#estrategia"];

interface Props {
  dict: Dictionary;
  locale: Locale;
}

// Direcao C: blocos em ziguezague. Alinhamento alterna esq/dir (mata a lista
// uniforme), numeral-fantasma sangra fora da grade, hairline vertical reativa
// (scaleY do centro no hover/foco). Sem icone, sem seta clichê por item.
export const ServicesZigzag = ({ dict, locale }: Props) => {
  const items = dict.services.items;

  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-28">
      <Grain className="opacity-[0.04] mix-blend-multiply" />
      <Container className="relative">
        <div className="flex items-end justify-between">
          <SectionLabel index={1}>{dict.services.badge}</SectionLabel>
          <Link
            href={`/${locale}/servicos`}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-brand-ink"
          >
            {dict.services.viewAll}
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        <div className="mt-14 space-y-12 md:mt-20 md:space-y-14">
          {items.map((item, i) => {
            const right = i % 2 === 1;
            return (
              <Link
                key={item.title}
                href={`/${locale}/servicos${ANCHORS[i]}`}
                className={cn(
                  "group block max-w-lg",
                  right && "md:ml-auto md:text-right",
                )}
              >
                <div className="relative pl-6 md:px-8">
                  {/* hairline vertical reativa */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1 h-[calc(100%-0.5rem)] w-px origin-center scale-y-0 bg-brand-primary transition-transform duration-500 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100",
                      right ? "right-0 left-auto" : "left-0",
                    )}
                  />
                  {/* numeral-fantasma sangrando */}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -top-8 select-none font-heading text-7xl font-semibold leading-none text-foreground/[0.06] md:text-8xl",
                      right ? "-right-2 md:-right-4" : "-left-2 md:-left-4",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="relative font-sans text-2xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-brand-ink md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="relative mt-3 font-mono text-xs uppercase leading-relaxed tracking-[0.1em] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
