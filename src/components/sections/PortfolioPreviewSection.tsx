import { PortfolioStripDraft } from "@/components/sections/portfolio/PortfolioStripDraft";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

interface PortfolioPreviewSectionProps {
  dict: Dictionary;
  locale: Locale;
}

// RASCUNHO Fase 5: troca o ring 2D (PortfolioCircle) pela faixa horizontal em
// moldura de browser com scroll-reveal. O PortfolioCircle continua no repo
// intacto caso o print indique reverter. A /portfolio (ring R3F) NÃO muda.
export const PortfolioPreviewSection = ({
  dict,
  locale,
}: PortfolioPreviewSectionProps) => {
  // id ancora pro item "Portfolio" do menu (a /portfolio dedicada virou
  // redirect). Wrapper so adiciona a ancora + offset do header fixo; a faixa
  // em si (PortfolioStripDraft) nao muda.
  return (
    <div id="portfolio" className="scroll-mt-24">
      <PortfolioStripDraft dict={dict} locale={locale} />
    </div>
  );
};
