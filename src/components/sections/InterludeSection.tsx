import { Container } from "@/components/layout/Container";
import { Grain } from "@/components/shared/Grain";
import type { Dictionary } from "@/i18n/dictionaries/pt";

interface InterludeSectionProps {
  dict: Dictionary;
}

/**
 * Faixa-respiro ESTATICA entre o Hero (agua, escuro) e a Servicos (campo WebGL,
 * claro). Sem animacao: e o "ar" que separa as duas cenas (uma assinatura por
 * cena, ~80% parado) e garante que agua e canvas nunca fiquem adjacentes. Server
 * Component: visivel por padrao em SSR/sem-JS/reduced-motion, identico sempre.
 */
export const InterludeSection = ({ dict }: InterludeSectionProps) => (
  <section className="relative overflow-hidden bg-background py-28 md:py-44">
    <Grain className="opacity-[0.04] mix-blend-multiply" />
    <Container className="relative">
      <p className="max-w-3xl font-heading text-[clamp(1.6rem,3.4vw,2.75rem)] font-semibold leading-snug tracking-tight">
        <span className="text-foreground">{dict.interlude.lead}</span>{" "}
        <span className="text-muted-foreground">{dict.interlude.tail}</span>
      </p>
    </Container>
  </section>
);
