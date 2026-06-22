"use client";

import { useRef, type MouseEvent } from "react";
import { useMotionValue } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionLabel } from "@/components/shared/SectionLabel";
import {
  PricingCard,
  type PricingTier,
} from "@/components/sections/pricing/PricingCard";
import {
  OUTSIDE_SENTINEL,
  Starfield,
} from "@/components/sections/pricing/Starfield";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

interface PricingSectionProps {
  dict: Dictionary;
  locale: Locale;
}

// Ordem dos planos: [Pulse, Frequency (highlighted), Amplitude]
const HIGHLIGHTED_INDEX = 1;
const POPULAR_LABEL: Record<Locale, string> = {
  pt: "Mais Popular",
  en: "Most Popular",
};

export const PricingSection = ({ dict, locale }: PricingSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(OUTSIDE_SENTINEL);
  const mouseY = useMotionValue(OUTSIDE_SENTINEL);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    mouseX.set(event.clientX);
    mouseY.set(event.clientY);
  };

  const handleMouseLeave = () => {
    mouseX.set(OUTSIDE_SENTINEL);
    mouseY.set(OUTSIDE_SENTINEL);
  };

  const tiers: PricingTier[] = dict.pricing.plans.map((plan, i) => ({
    name: plan.name,
    price: plan.price,
    period: plan.period,
    description: plan.description,
    features: plan.features,
    ctaLabel: plan.cta,
    ctaHref: `/${locale}/contato`,
    highlighted: i === HIGHLIGHTED_INDEX,
    popularLabel: POPULAR_LABEL[locale],
  }));

  return (
    <section
      id="investimento"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-muted py-24 md:py-32"
    >
      <Starfield
        mouseX={mouseX}
        mouseY={mouseY}
        containerRef={containerRef}
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel index={3}>{dict.pricing.badge}</SectionLabel>

          <h2 className="mt-6 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {dict.pricing.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            {dict.pricing.subheading}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <PricingCard key={tier.name} tier={tier} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
};
