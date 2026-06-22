"use client";

import { Container } from "@/components/layout/Container";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { FadeIn } from "@/components/shared/FadeIn";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

interface ServicesHeroSectionProps {
  dict: Dictionary;
  locale: Locale;
}

export const ServicesHeroSection = ({ dict }: ServicesHeroSectionProps) => {
  const { hero } = dict.servicesPage;

  return (
    <section className="pb-12 pt-32 md:pb-16 md:pt-40">
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <SectionBadge>{hero.badge}</SectionBadge>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {hero.heading}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
            {hero.subheading}
          </p>
        </FadeIn>
      </Container>
    </section>
  );
};
