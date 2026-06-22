"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";
import { FlipCard } from "@/components/sections/portfolio/FlipCard";
import { PortfolioOverlays } from "@/components/sections/portfolio/PortfolioOverlays";
import {
  computeCardTarget,
  createScatterPositions,
} from "@/components/sections/portfolio/positions";
import { PORTFOLIO_ITEMS, TOTAL_IMAGES } from "@/content/portfolio";
import type { Dictionary } from "@/i18n/dictionaries/pt";

interface PortfolioCircleProps {
  dict: Dictionary;
}

export const PortfolioCircle = ({ dict }: PortfolioCircleProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(el);
    setContainerSize({ width: el.offsetWidth, height: el.offsetHeight });
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  // Intro: scatter → line (0-400) → circle (400-1200), depois estável
  const introProgress = useTransform(
    scrollYProgress,
    [0, 0.15, 0.45],
    [0, 0.5, 1],
  );
  const smoothIntro = useSpring(introProgress, {
    stiffness: 40,
    damping: 20,
  });

  const [introValue, setIntroValue] = useState(0);

  useEffect(() => {
    return smoothIntro.on("change", setIntroValue);
  }, [smoothIntro]);

  const scatterPositions = useMemo(
    () => createScatterPositions(TOTAL_IMAGES),
    [],
  );

  return (
    <div
      ref={containerRef}
      className="relative h-[700px] w-full overflow-hidden md:h-[880px]"
    >
      <div className="flex h-full w-full flex-col items-center justify-center">
        <PortfolioOverlays introValue={introValue} dict={dict} />

        <div className="relative flex h-full w-full items-center justify-center">
          {PORTFOLIO_ITEMS.slice(0, TOTAL_IMAGES).map((item, i) => (
            <FlipCard
              key={item.image}
              image={item.image}
              href={item.href}
              alt={item.alt}
              priority={i < 3}
              target={computeCardTarget({
                index: i,
                introValue,
                containerSize,
                scatter: scatterPositions[i],
              })}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
