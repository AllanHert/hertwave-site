"use client";

import type { ComponentType, ReactNode } from "react";
import { motion } from "framer-motion";
import { Code2, Gauge, HeartHandshake, Paintbrush } from "lucide-react";
import {
  CodeVisual,
  LighthouseVisual,
} from "@/components/sections/about/DifferentialsVisuals";
import { SupportChatVisual } from "@/components/ui/support-chat-visual";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { cn } from "@/lib/utils";

const ICONS: readonly ComponentType<{ className?: string }>[] = [
  Code2,
  Paintbrush,
  Gauge,
  HeartHandshake,
];

const ACCENTS: readonly string[] = [
  "bg-brand-primary/10 text-brand-primary",
  "bg-purple-500/10 text-purple-600",
  "bg-green-500/10 text-green-600",
  "bg-amber-500/10 text-amber-600",
];

const buildVisuals = (dict: Dictionary): readonly (ReactNode | null)[] => [
  <CodeVisual key="code" />,
  null,
  <LighthouseVisual key="lighthouse" labels={dict.lighthouse} />,
  <SupportChatVisual key="support" chat={dict.supportChat} />,
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

// Cards 0 e 3 ocupam 2 colunas em md+ pra criar layout bento zigzag.
const isWide = (i: number) => i === 0 || i === 3;

interface AboutDifferentialsSectionProps {
  dict: Dictionary;
}

export const AboutDifferentialsSection = ({
  dict,
}: AboutDifferentialsSectionProps) => {
  const visuals = buildVisuals(dict);

  return (
    <section className="bg-muted py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {dict.about.differentials.heading}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            {dict.about.differentials.subheading}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {dict.about.differentials.items.map((card, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={card.title}
                variants={cardVariants}
                className={cn(
                  "rounded-2xl border border-border bg-background p-6 transition-shadow hover:shadow-md md:p-8",
                  isWide(i) && "md:col-span-2",
                )}
              >
                <div
                  className={cn(
                    "mb-4 inline-flex rounded-xl p-2.5",
                    ACCENTS[i],
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-semibold tracking-tight text-foreground">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {card.description}
                </p>
                {visuals[i]}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
