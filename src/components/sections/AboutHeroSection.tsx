"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";
import { AboutHeroImages } from "@/components/sections/about/AboutHeroImages";
import { ClipPathDefs } from "@/components/sections/about/ClipPathDefs";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const revealFromBelow: Variants = {
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { delay: i * 0.3, duration: 0.7 },
  }),
  hidden: { filter: "blur(10px)", y: 40, opacity: 0 },
};

const revealFromAbove: Variants = {
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { delay: i * 0.3, duration: 0.7 },
  }),
  hidden: { filter: "blur(10px)", y: -40, opacity: 0 },
};

const revealFade: Variants = {
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { delay: i * 0.3, duration: 0.7 },
  }),
  hidden: { opacity: 0 },
};

interface AboutHeroSectionProps {
  dict: Dictionary;
  locale: Locale;
}

export const AboutHeroSection = ({ dict, locale }: AboutHeroSectionProps) => {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-muted px-4 py-32"
    >
      <ClipPathDefs />

      <TimelineContent
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,#a3a3a32e_1px,transparent_1px),linear-gradient(to_bottom,#a3a3a32e_1px,transparent_1px)] bg-[size:70px_70px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_100%,#000_70%,transparent_110%)]"
        animationNum={3}
        customVariants={revealFade}
        timelineRef={heroRef}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-primary">
            <span
              className="size-1.5 rounded-full bg-brand-primary"
              aria-hidden
            />
            {dict.about.hero.badge}
          </span>
        </div>

        <h1 className="font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
          <VerticalCutReveal
            splitBy="words"
            staggerDuration={0.2}
            staggerFrom="last"
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 30,
              delay: 0.2,
            }}
            containerClassName="text-foreground leading-[120%] text-center justify-center items-center"
          >
            {dict.about.hero.heading}
          </VerticalCutReveal>
        </h1>

        <TimelineContent
          as="p"
          animationNum={0}
          customVariants={revealFromBelow}
          timelineRef={heroRef}
          className="mt-6 text-center text-sm leading-relaxed text-muted-foreground sm:text-lg"
        >
          {dict.about.hero.body}
        </TimelineContent>

        <TimelineContent
          animationNum={1}
          customVariants={revealFade}
          timelineRef={heroRef}
          className="mt-8 flex justify-center"
        >
          <Button size="lg" render={<Link href={`/${locale}/contato`} />}>
            {dict.about.hero.cta}
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </TimelineContent>
      </div>

      <AboutHeroImages
        heroRef={heroRef}
        revealFromBelow={revealFromBelow}
        revealFromAbove={revealFromAbove}
      />
    </section>
  );
};
