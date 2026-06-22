"use client";

import type {
  CSSProperties,
  ElementType,
  ReactNode,
  RefObject,
} from "react";
import { motion, useInView, type Variants } from "framer-motion";

interface TimelineContentProps {
  children?: ReactNode;
  animationNum: number;
  customVariants?: Variants;
  timelineRef: RefObject<HTMLElement | null>;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}

export const TimelineContent = ({
  children,
  animationNum,
  customVariants,
  timelineRef,
  as: Tag = "div",
  className,
  style,
}: TimelineContentProps) => {
  const MotionTag = motion.create(Tag);
  const isInView = useInView(timelineRef, { once: true, margin: "-100px" });

  return (
    <MotionTag
      custom={animationNum}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={customVariants}
      className={className}
      style={style}
    >
      {children}
    </MotionTag>
  );
};
