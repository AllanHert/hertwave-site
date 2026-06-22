"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { cn } from "@/lib/utils";

export interface ProcessTimelineEntry {
  icon: ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
}

interface ProcessTimelineProps {
  title?: string;
  description?: string;
  entries: ProcessTimelineEntry[];
  className?: string;
}

export const ProcessTimeline = ({
  title,
  description,
  entries,
  className,
}: ProcessTimelineProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setSentinelRef = (el: HTMLDivElement | null, i: number) => {
    sentinelRefs.current[i] = el;
  };

  useEffect(() => {
    if (!sentinelRefs.current.length) return;

    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      const centerY = window.innerHeight / 3;
      let bestIndex = 0;
      let bestDist = Infinity;

      sentinelRefs.current.forEach((node, i) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const dist = Math.abs(mid - centerY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIndex = i;
        }
      });

      setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className={cn("py-20 md:py-28 lg:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {(title || description) && (
          <div className="mx-auto mb-16 max-w-3xl md:mb-24">
            {title && (
              <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-foreground md:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="mx-auto max-w-3xl space-y-16 md:space-y-24">
          {entries.map((entry, index) => {
            const isActive = index === activeIndex;
            const Icon = entry.icon;
            return (
              <div
                key={index}
                className="relative flex flex-col gap-4 md:flex-row md:gap-16"
                aria-current={isActive ? "true" : "false"}
              >
                <div className="top-8 flex h-min w-64 shrink-0 items-center gap-4 md:sticky">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "rounded-lg p-2 transition-colors duration-300",
                        isActive
                          ? "bg-brand-primary text-white"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">
                        {entry.title}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {entry.subtitle}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  ref={(el) => setSentinelRef(el, index)}
                  aria-hidden
                  className="pointer-events-none absolute -top-24 left-0 h-12 w-12 opacity-0"
                />

                <article
                  className={cn(
                    "flex flex-col rounded-2xl border border-border p-6 transition-all duration-300",
                    isActive ? "bg-card shadow-lg" : "bg-card/50",
                  )}
                >
                  <Image
                    src={entry.image}
                    alt={entry.imageAlt}
                    width={800}
                    height={450}
                    className="mb-4 h-72 w-full rounded-lg object-cover"
                    loading="lazy"
                  />
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3
                        className={cn(
                          "font-heading text-lg font-semibold tracking-tight transition-colors duration-200 md:text-xl",
                          isActive ? "text-foreground" : "text-foreground/70",
                        )}
                      >
                        {entry.title}
                      </h3>
                      <p
                        className={cn(
                          "text-sm leading-relaxed transition-all duration-300 md:text-base",
                          isActive
                            ? "text-muted-foreground"
                            : "line-clamp-2 text-muted-foreground/60",
                        )}
                      >
                        {entry.description}
                      </p>
                    </div>

                    <div
                      aria-hidden={!isActive}
                      className={cn(
                        "grid transition-all duration-500 ease-out",
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        {entry.items.length > 0 && (
                          <div className="mt-2 rounded-lg border border-border bg-background p-4">
                            <ul className="space-y-2">
                              {entry.items.map((item, itemIndex) => (
                                <li
                                  key={itemIndex}
                                  className="flex items-start gap-2 text-sm text-muted-foreground"
                                >
                                  <div className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-primary/60" />
                                  <span className="leading-relaxed">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
