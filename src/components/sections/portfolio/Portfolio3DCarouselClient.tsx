"use client";

import dynamic from "next/dynamic";
import type { Dictionary } from "@/i18n/dictionaries/pt";

const Portfolio3DCarousel = dynamic(
  () =>
    import("@/components/sections/portfolio/Portfolio3DCarousel").then(
      (m) => m.Portfolio3DCarousel,
    ),
  { ssr: false },
);

interface Portfolio3DCarouselClientProps {
  dict: Dictionary;
}

export const Portfolio3DCarouselClient = ({
  dict,
}: Portfolio3DCarouselClientProps) => <Portfolio3DCarousel dict={dict} />;
