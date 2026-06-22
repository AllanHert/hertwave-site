import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Grain } from "@/components/shared/Grain";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const ANCHORS = ["#web-design", "#desenvolvimento", "#branding", "#estrategia"];
// indentacao escalonada (quebra de grade, anti-lista-uniforme)
const INDENT = ["md:ml-0", "md:ml-[12%]", "md:ml-[4%]", "md:ml-[16%]"];

interface Props {
  dict: Dictionary;
  locale: Locale;
}

// Direcao A: spread de revista. Grade assimetrica, rotulo mono vertical, numeral
// Fraunces italico oversized sangrando como grafismo, indentacao escalonada.
export const ServicesSpread = ({ dict, locale }: Props) => {
  const items = dict.services.items;

  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-28">
      <Grain className="opacity-[0.04] mix-blend-multiply" />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-8">
          {/* coluna estreita: rotulo mono vertical + heading ancorado embaixo */}
          <header className="md:col-span-4 md:flex md:flex-col md:justify-between">
            <div className="flex items-center gap-4 md:items-start">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-brand-ink md:[writing-mode:vertical-rl] md:rotate-180">
                {dict.services.badge}
              </span>
              <span className="hidden h-px w-12 bg-border md:hidden" aria-hidden />
            </div>
            <h2 className="mt-6 max-w-xs font-heading text-3xl font-semibold leading-[1.05] tracking-tight text-foreground md:mt-0 md:text-[2.5rem]">
              {dict.services.heading}
            </h2>
            <Link
              href={`/${locale}/servicos`}
              className="group mt-8 hidden items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-brand-ink md:inline-flex"
            >
              {dict.services.viewAll}
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </header>

          {/* coluna larga: os 4 servicos com numeral italico como grafismo */}
          <div className="md:col-span-8">
            {items.map((item, i) => (
              <Link
                key={item.title}
                href={`/${locale}/servicos${ANCHORS[i]}`}
                className={cn(
                  "group relative flex items-start gap-5 py-7 md:gap-8 md:py-8",
                  i !== items.length - 1 && "border-b border-border",
                  INDENT[i],
                )}
              >
                <span
                  aria-hidden
                  className="-mt-3 select-none font-heading text-5xl font-semibold italic leading-none text-foreground/15 transition-colors duration-300 group-hover:text-brand-primary/70 md:-ml-10 md:-mt-5 md:text-7xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-brand-ink md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-1 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <Link
          href={`/${locale}/servicos`}
          className="group mt-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-brand-ink md:hidden"
        >
          {dict.services.viewAll}
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </Link>
      </Container>
    </section>
  );
};
