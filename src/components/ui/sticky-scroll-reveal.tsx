"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

interface StickyScrollContent {
  title: string;
  description: string;
  content?: ReactNode;
}

interface StickyScrollRevealProps {
  content: StickyScrollContent[];
  contentClassName?: string;
}

// Gradientes na paleta Hertwave
const LINEAR_GRADIENTS = [
  "linear-gradient(to bottom right, #0070f3, #00c6ff)",
  "linear-gradient(to bottom right, #0070f3, #7c3aed)",
  "linear-gradient(to bottom right, #06b6d4, #10b981)",
  "linear-gradient(to bottom right, #7c3aed, #ec4899)",
];

export const StickyScrollReveal = ({
  content,
  contentClassName,
}: StickyScrollRevealProps) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardsBreakpoints = content.map((_, index) => index / cardLength);
    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0,
    );
    setActiveCard(closestBreakpointIndex);
  });

  const [backgroundGradient, setBackgroundGradient] = useState(
    LINEAR_GRADIENTS[0],
  );

  useEffect(() => {
    setBackgroundGradient(LINEAR_GRADIENTS[activeCard % LINEAR_GRADIENTS.length]);
  }, [activeCard]);

  return (
    <div
      className="relative flex justify-between gap-10 rounded-3xl p-6 md:p-10"
      ref={ref}
    >
      <div className="relative flex items-start px-2 md:px-4">
        <div className="max-w-lg">
          {content.map((item, index) => (
            <div
              key={item.title + index}
              className="my-20 first:mt-10 last:mb-10"
            >
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: activeCard === index ? 1 : 0.15 }}
                transition={{ duration: 0.3 }}
                className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl"
              >
                {item.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: activeCard === index ? 1 : 0.15 }}
                transition={{ duration: 0.3 }}
                className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                {item.description}
              </motion.p>
            </div>
          ))}
          <div className="h-40" />
        </div>
      </div>

      <div
        style={{ background: backgroundGradient }}
        className={cn(
          "sticky top-32 hidden h-72 w-96 overflow-hidden rounded-2xl shadow-2xl shadow-brand-primary/10 lg:block",
          contentClassName,
        )}
      >
        {content[activeCard]?.content ?? null}
      </div>
    </div>
  );
};
