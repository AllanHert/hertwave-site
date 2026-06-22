"use client";

import type { Dictionary } from "@/i18n/dictionaries/pt";

interface PortfolioOverlaysProps {
  introValue: number;
  dict: Dictionary;
}

export const PortfolioOverlays = ({
  introValue,
  dict,
}: PortfolioOverlaysProps) => {
  // Fade in quando o círculo termina de se formar (introValue 0.8 → 1)
  const opacity = Math.min(Math.max((introValue - 0.8) / 0.2, 0), 1);

  return (
    <div
      style={{ opacity }}
      className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex w-full max-w-[260px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center px-2 text-center transition-opacity sm:max-w-[320px] md:max-w-[420px] lg:max-w-[500px]"
    >
      <h2 className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl md:text-3xl lg:text-4xl">
        {dict.portfolioPreview.headingPrefix}{" "}
        <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
          {dict.portfolioPreview.headingHighlight}
        </span>
      </h2>
      <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground md:text-xs">
        {dict.portfolioPreview.cta}
      </p>
    </div>
  );
};
