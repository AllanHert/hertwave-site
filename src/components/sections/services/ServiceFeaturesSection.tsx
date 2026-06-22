"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  Code2,
  Compass,
  Database,
  Fingerprint,
  Globe,
  Layers,
  Layout,
  Lightbulb,
  MessageSquare,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  PieChart,
  Search,
  Shield,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { BentoFeatureCard } from "@/components/ui/bento-feature-card";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

interface ServiceFeaturesSectionProps {
  dict: Dictionary;
  locale: Locale;
}

type LucideIcon = ComponentType<{ className?: string }>;

interface ServiceConfig {
  gradientFrom: string;
  gradientTo: string;
  icons: readonly LucideIcon[];
}

const SERVICE_CONFIG: readonly ServiceConfig[] = [
  {
    gradientFrom: "#0070f3",
    gradientTo: "#38bdf8",
    icons: [
      Palette,
      Layout,
      MonitorSmartphone,
      MousePointerClick,
      Accessibility,
      Layers,
    ],
  },
  {
    gradientFrom: "#06b6d4",
    gradientTo: "#22d3ee",
    icons: [Code2, Zap, Search, Shield, Globe, Database],
  },
  {
    gradientFrom: "#7c3aed",
    gradientTo: "#a78bfa",
    icons: [Fingerprint, MessageSquare, Palette, Layers, Target, Lightbulb],
  },
  {
    gradientFrom: "#059669",
    gradientTo: "#34d399",
    icons: [BarChart3, TrendingUp, Users, MessageSquare, PieChart, Compass],
  },
];

export const ServiceFeaturesSection = ({
  dict,
  locale,
}: ServiceFeaturesSectionProps) => {
  const { details, featuresHeader } = dict.servicesPage;

  return (
    <section className="relative py-24 md:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-white/70 backdrop-blur-sm"
      />

      <Container>
        <FadeIn className="mx-auto mb-16 max-w-3xl text-center">
          <SectionBadge>{featuresHeader.badge}</SectionBadge>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {featuresHeader.heading}
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {featuresHeader.subheading}
          </p>
        </FadeIn>

        <div className="space-y-28">
          {details.map((service, serviceIdx) => {
            const config = SERVICE_CONFIG[serviceIdx];
            const ServiceIcon = config.icons[0];

            return (
              <FadeIn
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
              >
                <div className="mb-10 flex items-center gap-4">
                  <div
                    className="flex size-12 items-center justify-center rounded-xl"
                    style={{
                      background: `linear-gradient(135deg, ${config.gradientFrom}, ${config.gradientTo})`,
                    }}
                  >
                    <ServiceIcon className="size-6 text-white" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
                    {service.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {service.features.map((feature, itemIdx) => {
                    const IconComponent =
                      config.icons[itemIdx % config.icons.length];

                    return (
                      <BentoFeatureCard
                        key={feature.title}
                        title={feature.title}
                        description={feature.description}
                        gradientFrom={config.gradientFrom}
                        gradientTo={config.gradientTo}
                        icon={<IconComponent className="size-7 text-white" />}
                        className={cn(itemIdx === 0 && "md:col-span-2 lg:col-span-1")}
                      />
                    );
                  })}
                </div>

                <div className="mt-8 flex justify-start">
                  <Link
                    href={`/${locale}/contato`}
                    className="group/cta inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground shadow-sm transition-all duration-200 hover:border-brand-primary hover:text-brand-primary hover:shadow-lg"
                  >
                    {service.cta}
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                  </Link>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
