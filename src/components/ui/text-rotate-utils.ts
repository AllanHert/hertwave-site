import type { AnimatePresenceProps, MotionProps, Transition } from "framer-motion";

export interface TextRotateProps {
  texts: string[];
  rotationInterval?: number;
  initial?: MotionProps["initial"];
  animate?: MotionProps["animate"];
  exit?: MotionProps["exit"];
  animatePresenceMode?: AnimatePresenceProps["mode"];
  animatePresenceInitial?: boolean;
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center" | number | "random";
  transition?: Transition;
  loop?: boolean;
  auto?: boolean;
  splitBy?: "words" | "characters" | "lines" | string;
  onNext?: (index: number) => void;
  mainClassName?: string;
  splitLevelClassName?: string;
  elementLevelClassName?: string;
}

export interface TextRotateRef {
  next: () => void;
  previous: () => void;
  jumpTo: (index: number) => void;
  reset: () => void;
}

export interface WordObject {
  characters: string[];
  needsSpace: boolean;
}

export const splitIntoCharacters = (text: string): string[] => {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }
  return Array.from(text);
};

export const buildStaggerDelay = (
  staggerFrom: TextRotateProps["staggerFrom"] = "first",
  staggerDuration = 0,
) => {
  return (index: number, totalChars: number) => {
    if (staggerFrom === "first") return index * staggerDuration;
    if (staggerFrom === "last")
      return (totalChars - 1 - index) * staggerDuration;
    if (staggerFrom === "center") {
      const center = Math.floor(totalChars / 2);
      return Math.abs(center - index) * staggerDuration;
    }
    if (staggerFrom === "random") {
      return Math.floor(Math.random() * totalChars) * staggerDuration;
    }
    return Math.abs((staggerFrom as number) - index) * staggerDuration;
  };
};
