"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface GridPatternProps {
  offsetX: MotionValue<number>;
  offsetY: MotionValue<number>;
}

const GridPattern = ({ offsetX, offsetY }: GridPatternProps) => {
  return (
    <svg className="h-full w-full">
      <defs>
        <motion.pattern
          id="infinite-grid-pattern"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          x={offsetX}
          y={offsetY}
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-brand-primary"
          />
        </motion.pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#infinite-grid-pattern)" />
    </svg>
  );
};

interface InfiniteGridBackgroundProps {
  children: ReactNode;
  className?: string;
}

export const InfiniteGridBackground = ({
  children,
  className,
}: InfiniteGridBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const gridOffsetX = useMotionValue(0);
  const gridOffsetY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  useAnimationFrame(() => {
    gridOffsetX.set((gridOffsetX.get() + 0.3) % 40);
    gridOffsetY.set((gridOffsetY.get() + 0.3) % 40);
  });

  const maskImage = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={cn("relative overflow-hidden", className)}
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]">
        <GridPattern offsetX={gridOffsetX} offsetY={gridOffsetY} />
      </div>

      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      >
        <GridPattern offsetX={gridOffsetX} offsetY={gridOffsetY} />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -right-[15%] -top-[15%] h-[35%] w-[35%] rounded-full bg-brand-primary/15 blur-[120px]" />
        <div className="absolute -top-[5%] right-[10%] h-[20%] w-[20%] rounded-full bg-brand-secondary/10 blur-[100px]" />
        <div className="absolute -bottom-[15%] -left-[10%] h-[35%] w-[35%] rounded-full bg-brand-primary/10 blur-[120px]" />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
};
