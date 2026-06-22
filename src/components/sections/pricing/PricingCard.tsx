"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  popularLabel: string;
}

interface PriceParts {
  currency: string | null;
  amount: string;
  isCustom: boolean;
}

const splitPrice = (price: string): PriceParts => {
  if (price.startsWith("R$")) {
    return { currency: "R$", amount: price.slice(2).trim(), isCustom: false };
  }
  if (price.startsWith("$")) {
    return { currency: "$", amount: price.slice(1).trim(), isCustom: false };
  }
  return { currency: null, amount: price, isCustom: true };
};

interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

export const PricingCard = ({ tier, index }: PricingCardProps) => {
  const {
    name,
    price,
    period,
    description,
    features,
    ctaLabel,
    ctaHref,
    highlighted,
    popularLabel,
  } = tier;
  const { currency, amount, isCustom } = splitPrice(price);

  return (
    <motion.article
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: highlighted ? -20 : 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: index * 0.15,
      }}
      className={cn(
        "relative flex flex-col rounded-2xl bg-card/80 p-8 backdrop-blur-sm transition-shadow duration-300 md:p-10",
        highlighted
          ? "border-2 border-brand-primary shadow-card-hover"
          : "border border-border shadow-card hover:shadow-card-hover",
      )}
    >
      {highlighted && (
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div className="flex items-center gap-1.5 rounded-full bg-brand-primary px-4 py-1.5">
            <Star className="size-4 fill-current text-white" aria-hidden />
            <span className="text-sm font-semibold text-white">
              {popularLabel}
            </span>
          </div>
        </div>
      )}

      <h3 className="font-heading text-xl font-semibold text-foreground">
        {name}
      </h3>

      <div className="mt-4 flex items-baseline gap-1">
        {currency && (
          <span className="font-heading text-2xl font-bold text-muted-foreground">
            {currency}
          </span>
        )}
        <span
          className={cn(
            "font-heading font-bold tracking-tight text-foreground",
            isCustom ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl",
          )}
        >
          {amount}
        </span>
        {period && (
          <span className="text-sm font-medium text-muted-foreground">
            {period}
          </span>
        )}
      </div>

      <p className="mt-3 text-sm text-muted-foreground">{description}</p>

      <div className="my-6 border-t border-border" />

      <ul className="flex flex-1 flex-col gap-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check
              className="mt-0.5 size-5 shrink-0 text-brand-primary"
              aria-hidden
            />
            <span className="text-sm text-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button
          variant={highlighted ? "default" : "outline"}
          size="lg"
          className="w-full"
          onClick={() => analytics.pricingCTAClick(name)}
          render={<Link href={ctaHref} />}
        >
          {ctaLabel}
        </Button>
      </div>
    </motion.article>
  );
};
