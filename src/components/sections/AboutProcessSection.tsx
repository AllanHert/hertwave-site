"use client";

import { Code, MessageSquare, Palette, Rocket } from "lucide-react";
import type { ComponentType } from "react";
import { InfiniteGridBackground } from "@/components/ui/infinite-grid-background";
import {
  ProcessTimeline,
  type ProcessTimelineEntry,
} from "@/components/ui/process-timeline";
import type { Dictionary } from "@/i18n/dictionaries/pt";

const STEP_ICONS: readonly ComponentType<{ className?: string }>[] = [
  MessageSquare,
  Palette,
  Code,
  Rocket,
];

const STEP_IMAGES = [
  "/images/portfolio/process-01-briefing.jpg",
  "/images/portfolio/process-02-design.jpg",
  "/images/portfolio/process-03-dev.jpg",
  "/images/portfolio/process-04-launch.jpg",
];

interface AboutProcessSectionProps {
  dict: Dictionary;
}

export const AboutProcessSection = ({ dict }: AboutProcessSectionProps) => {
  const entries: ProcessTimelineEntry[] = dict.about.process.steps.map(
    (step, i) => ({
      icon: STEP_ICONS[i],
      title: step.title,
      subtitle: step.subtitle,
      description: step.description,
      items: [...step.items],
      image: STEP_IMAGES[i],
      imageAlt: step.imageAlt,
    }),
  );

  return (
    <InfiniteGridBackground>
      <ProcessTimeline
        title={dict.about.process.heading}
        description={dict.about.process.subheading}
        entries={entries}
      />
    </InfiniteGridBackground>
  );
};
