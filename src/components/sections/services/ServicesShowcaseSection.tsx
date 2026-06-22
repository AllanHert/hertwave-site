"use client";

import { Container } from "@/components/layout/Container";
import { StickyScrollReveal } from "@/components/ui/sticky-scroll-reveal";
import {
  BrandingVisual,
  StrategyVisual,
  WebDesignVisual,
  WebDevVisual,
} from "@/components/sections/services/ServiceVisuals";
import type { Dictionary } from "@/i18n/dictionaries/pt";

interface ServicesShowcaseSectionProps {
  dict: Dictionary;
}

export const ServicesShowcaseSection = ({
  dict,
}: ServicesShowcaseSectionProps) => {
  const { details, visuals } = dict.servicesPage;

  const serviceVisuals = [
    <WebDesignVisual key="web-design" />,
    <WebDevVisual key="web-dev" />,
    <BrandingVisual key="branding" labels={visuals} />,
    <StrategyVisual key="strategy" labels={visuals} />,
  ];

  const content = details.map((service, index) => ({
    title: service.title,
    description: service.description,
    content: serviceVisuals[index] ?? null,
  }));

  return (
    <section className="py-8 md:py-16">
      <Container>
        <StickyScrollReveal content={content} />
      </Container>
    </section>
  );
};
