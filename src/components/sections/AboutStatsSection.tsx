"use client";

import { StatsChart } from "@/components/ui/stats-chart";
import type { Dictionary } from "@/i18n/dictionaries/pt";

interface AboutStatsSectionProps {
  dict: Dictionary;
}

export const AboutStatsSection = ({ dict }: AboutStatsSectionProps) => {
  return (
    <section className="w-full py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 text-left md:px-6 lg:px-8">
        <h3 className="mb-16 font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-4xl">
          {dict.about.stats.heading}{" "}
          <span className="text-muted-foreground">
            {dict.about.stats.subheading}
          </span>
        </h3>

        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {dict.about.stats.items.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-3xl font-semibold text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-base text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <StatsChart />
    </section>
  );
};
