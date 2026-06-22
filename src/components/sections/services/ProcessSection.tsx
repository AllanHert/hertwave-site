"use client";

import type { ComponentType } from "react";
import { Code2, PenTool, Rocket, Search } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { FadeIn } from "@/components/shared/FadeIn";
import { ProcessTabs, type ProcessTab } from "@/components/ui/process-tabs";
import {
  AmplitudeVisual,
  FrequenciaVisual,
  PropagacaoVisual,
  SintoniaVisual,
} from "@/components/sections/services/ProcessVisuals";
import type { Dictionary } from "@/i18n/dictionaries/pt";

interface ProcessSectionProps {
  dict: Dictionary;
}

type LucideIcon = ComponentType<{ className?: string }>;

const STEP_ICONS: readonly LucideIcon[] = [Search, PenTool, Code2, Rocket];

const STEP_GRADIENTS = [
  "from-brand-primary to-cyan-500",
  "from-violet-500 to-purple-500",
  "from-cyan-500 to-teal-500",
  "from-emerald-500 to-green-500",
] as const;

export const ProcessSection = ({ dict }: ProcessSectionProps) => {
  const { process, visuals } = dict.servicesPage;

  const stepVisuals = [
    <SintoniaVisual key="sintonia" />,
    <FrequenciaVisual key="frequencia" />,
    <PropagacaoVisual key="propagacao" />,
    <AmplitudeVisual key="amplitude" labels={visuals} />,
  ];

  const tabs: ProcessTab[] = process.steps.map((step, idx) => {
    const Icon = STEP_ICONS[idx];
    const gradient = STEP_GRADIENTS[idx];

    return {
      id: `step-${idx}`,
      number: step.number,
      title: step.title,
      content: (
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:grid-cols-2 md:gap-12 md:p-10">
          <div className="flex min-h-[250px] items-center justify-center md:min-h-[300px]">
            {stepVisuals[idx]}
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-4 flex items-center gap-3">
              <div
                className={`flex size-10 items-center justify-center rounded-lg bg-gradient-to-br ${gradient}`}
              >
                <Icon className="size-5 text-white" />
              </div>
              <span className="font-mono text-xs text-neutral-500">
                {step.subtitle}
              </span>
            </div>

            <h3 className="font-heading text-2xl font-bold text-white md:text-3xl">
              {step.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-neutral-400">
              {step.description}
            </p>

            <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
              <div className="size-1.5 rounded-full bg-brand-primary" />
              {step.duration}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2">
              {step.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm text-neutral-300"
                >
                  <div className="size-1 rounded-full bg-brand-primary/60" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    };
  });

  return (
    <section className="bg-neutral-950 py-24 md:py-32">
      <Container>
        <FadeIn className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <SectionBadge variant="dark">{process.badge}</SectionBadge>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {process.heading}
          </h2>
          <p className="mt-6 text-lg leading-8 text-neutral-400">
            {process.subheading}
          </p>
        </FadeIn>

        <ProcessTabs tabs={tabs} />
      </Container>
    </section>
  );
};
