import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Grain } from "@/components/shared/Grain";
import { SectionLabel } from "@/components/shared/SectionLabel";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const ANCHORS = ["#web-design", "#desenvolvimento", "#branding", "#estrategia"];

interface Props {
  dict: Dictionary;
  locale: Locale;
}

// Direcao B: marquee de frequencia (= Hertwave, hertz/onda). Titulos oversized
// em ticker horizontal; outline por padrao, preenche azul + pausa no hover.
// Sem canvas - so CSS transform. O movimento SIGNIFICA a marca (sinal/onda).
export const ServicesMarquee = ({ dict, locale }: Props) => {
  const items = dict.services.items;

  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-24">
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
      </Container>

      <div className="mt-10 border-t border-border">
        {items.map((item, i) => (
          <Link
            key={item.title}
            href={`/${locale}/servicos${ANCHORS[i]}`}
            className="group block border-b border-border py-4 md:py-5"
          >
            <Container>
              <div className="flex items-baseline gap-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
                <span className="text-brand-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px flex-1 bg-border" aria-hidden />
                <span className="line-clamp-1 max-w-[60%] text-right">{item.description}</span>
              </div>
            </Container>

            <div className="relative mt-1 overflow-hidden">
              <div className="flex w-max animate-marquee whitespace-nowrap will-change-transform group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                    {[0, 1, 2].map((rep) => (
                      <span key={rep} className="flex items-center">
                        <span className="px-6 font-heading text-[clamp(2.5rem,8vw,5.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-transparent transition-colors duration-300 [-webkit-text-stroke:1px_var(--color-foreground)] group-hover:text-brand-primary group-hover:[-webkit-text-stroke:0px]">
                          {item.title}
                        </span>
                        <span className="text-brand-primary/70" aria-hidden>
                          &#9679;
                        </span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
