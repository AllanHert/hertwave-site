import type { Locale } from "@/i18n/config";

// Itens do portfólio da HOME (prévia com scroll-reveal).
// SEPARADO de portfolio.ts de propósito: a página /portfolio (ring R3F) NÃO é
// tocada. Aqui usamos screenshots full-page (página inteira) gerados por
// `pnpm capture:portfolio`.
//
// RASCUNHO: "now-marketing" e "now-imoveis" são clientes reais. Os demais são
// placeholders reusando crops existentes até termos os clientes reais + o
// print de referência do layout.

export interface HomePortfolioItem {
  slug: string;
  href: string;
  title: string;
  /** rótulo bilíngue (exibido em uppercase pelo componente) */
  category: Record<Locale, string>;
  /** topo (1440x900), fallback/estado inicial */
  thumb: string;
  /** página inteira (1440 x altura), revelada no hover */
  full: string;
  fullWidth: number;
  fullHeight: number;
  real: boolean;
}

const TBD: Record<Locale, string> = { pt: "A definir", en: "TBD" };

export const HOME_PORTFOLIO: readonly HomePortfolioItem[] = [
  {
    slug: "now-marketing",
    href: "https://nowmarketing.com.br",
    title: "Now Marketing",
    category: { pt: "Agência de marketing", en: "Marketing agency" },
    thumb: "/images/portfolio/now-marketing.jpg",
    full: "/images/portfolio/now-marketing-full.jpg",
    fullWidth: 1440,
    fullHeight: 10673,
    real: true,
  },
  {
    slug: "now-imoveis",
    href: "https://nowimoveis.com",
    title: "Now! Imóveis",
    category: { pt: "Imobiliária", en: "Real estate" },
    thumb: "/images/portfolio/now-imoveis.jpg",
    full: "/images/portfolio/now-imoveis-full.jpg",
    fullWidth: 1440,
    fullHeight: 5243,
    real: true,
  },
  {
    slug: "ph-03",
    href: "#",
    title: "Projeto (placeholder)",
    category: TBD,
    thumb: "/images/portfolio/site-09.jpg",
    full: "/images/portfolio/site-09.jpg",
    fullWidth: 1440,
    fullHeight: 900,
    real: false,
  },
  {
    slug: "ph-04",
    href: "#",
    title: "Projeto (placeholder)",
    category: TBD,
    thumb: "/images/portfolio/site-13.jpg",
    full: "/images/portfolio/site-13.jpg",
    fullWidth: 1440,
    fullHeight: 900,
    real: false,
  },
];
