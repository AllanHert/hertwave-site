"use client";

import type { RefObject } from "react";
import Image from "next/image";
import type { Variants } from "framer-motion";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { cn } from "@/lib/utils";

interface ImageData {
  src: string;
  alt: string;
  clipId: string;
  rotation: "rotate-6" | "-rotate-6";
  direction: "below" | "above";
}

const IMAGES: readonly ImageData[] = [
  {
    src: "/images/portfolio/about-01.jpg",
    alt: "Projetos de design premiados",
    clipId: "clip-squiggle",
    rotation: "rotate-6",
    direction: "below",
  },
  {
    src: "/images/portfolio/about-02-stripe.jpg",
    alt: "Interface de pagamentos moderna",
    clipId: "clip-flower",
    rotation: "-rotate-6",
    direction: "above",
  },
  {
    src: "/images/portfolio/about-03.jpg",
    alt: "Templates de sites modernos",
    clipId: "clip-clover",
    rotation: "rotate-6",
    direction: "above",
  },
  {
    src: "/images/portfolio/about-04.jpg",
    alt: "Sites premiados internacionalmente",
    clipId: "clip-blob",
    rotation: "-rotate-6",
    direction: "above",
  },
];

interface AboutHeroImagesProps {
  heroRef: RefObject<HTMLElement | null>;
  revealFromBelow: Variants;
  revealFromAbove: Variants;
}

export const AboutHeroImages = ({
  heroRef,
  revealFromBelow,
  revealFromAbove,
}: AboutHeroImagesProps) => {
  return (
    <div className="mx-auto grid h-[14rem] max-w-6xl grid-cols-4 gap-4 pt-20 sm:h-[16rem] md:h-[22rem] lg:h-[26rem]">
      {IMAGES.map((image, i) => (
        <TimelineContent
          key={image.clipId}
          as="figure"
          animationNum={i + 2}
          timelineRef={heroRef}
          customVariants={
            image.direction === "below" ? revealFromBelow : revealFromAbove
          }
          className="size-full overflow-hidden rounded-lg"
          style={{ clipPath: `url(#${image.clipId})` }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={600}
            height={400}
            className={cn("size-full object-cover", image.rotation)}
          />
        </TimelineContent>
      ))}
    </div>
  );
};
