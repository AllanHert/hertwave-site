"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextRotate } from "@/components/ui/text-rotate";
import { Container } from "@/components/layout/Container";
import { Grain } from "@/components/shared/Grain";
import { useIsLighthouse } from "@/hooks/useIsLighthouse";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const GLSLHills = dynamic(
  () =>
    import("@/components/sections/hero/GLSLHills").then((m) => m.GLSLHills),
  { ssr: false },
);

interface HeroSectionProps {
  dict: Dictionary;
  locale: Locale;
}

export const HeroSection = ({ dict, locale }: HeroSectionProps) => {
  const isLighthouse = useIsLighthouse();

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#030712] pt-24 pb-20 md:pt-28 md:pb-28">
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[58vh] md:h-[62vh]">
        {!isLighthouse && <GLSLHills speed={0.45} cameraZ={110} />}
        {!isLighthouse && (
          <Grain className="opacity-[0.1] mix-blend-overlay" />
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#030712] via-[#030712]/70 to-transparent" />
      </div>

      <Container className="relative z-10 flex flex-1 flex-col items-center justify-center">
        <div className="w-full max-w-[920px] min-h-[612px] text-center md:min-h-[560px]">
          <span className="animate-hero-reveal inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-brand-secondary">
            <span className="h-px w-6 bg-brand-secondary/60" aria-hidden />
            {dict.hero.badge}
          </span>

          <h1
            className="animate-hero-reveal mt-7 font-sans text-[clamp(2.25rem,5vw,4.75rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white"
            style={{ animationDelay: "100ms" }}
          >
            <span className="block">
              {dict.hero.headline}{" "}
              <span className="font-accent text-brand-secondary italic">
                {dict.hero.headlineHighlight}
              </span>
            </span>
            {/* linha rotativa: bloco próprio com altura reservada + overflow
                clip (as palavras animam y e não vazam pra linha de cima) */}
            <span className="mt-1 block min-h-[1.18em] overflow-hidden whitespace-nowrap md:mt-2">
              {isLighthouse ? (
                dict.hero.rotatingTexts[0]
              ) : (
                <TextRotate
                  texts={[...dict.hero.rotatingTexts]}
                  splitBy="words"
                  mainClassName="justify-center flex-nowrap whitespace-nowrap"
                  staggerDuration={0.05}
                  staggerFrom="first"
                  rotationInterval={3000}
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                />
              )}
            </span>
          </h1>

          <p
            className="animate-hero-reveal mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl"
            style={{ animationDelay: "200ms" }}
          >
            {dict.hero.body}
          </p>

          <div
            className="animate-hero-reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            style={{ animationDelay: "300ms" }}
          >
            <Button size="lg" render={<Link href={`/${locale}/portfolio`} />}>
              {dict.hero.ctaPrimary}
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              render={<Link href={`/${locale}/contato`} />}
            >
              {dict.hero.ctaSecondary}
            </Button>
          </div>

          <p
            className="animate-hero-reveal mt-12 font-mono text-xs uppercase tracking-[0.2em] text-white/60"
            style={{ animationDelay: "400ms" }}
          >
            {dict.hero.socialProof}
          </p>
        </div>
      </Container>
    </section>
  );
};
