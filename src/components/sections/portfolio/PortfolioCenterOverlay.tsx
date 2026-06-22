"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioItem } from "@/content/portfolio";

interface PortfolioCenterOverlayProps {
  item: PortfolioItem | null;
  idleText: string;
  visitCta: string;
}

export const PortfolioCenterOverlay = ({
  item,
  idleText,
  visitCta,
}: PortfolioCenterOverlayProps) => {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 justify-center">
      <AnimatePresence mode="wait">
        {item ? (
          <motion.div
            key={item.alt}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 w-full max-w-md text-center"
          >
            <h3 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {item.alt}
            </h3>

            <div className="mt-4 overflow-hidden rounded-xl border border-border shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.alt}
                className="aspect-video w-full object-cover"
              />
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              {item.description}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-primary">
              {visitCta}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </p>
          </motion.div>
        ) : (
          <motion.p
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground"
          >
            {idleText}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
