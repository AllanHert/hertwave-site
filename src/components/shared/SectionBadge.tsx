import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionBadgeVariant = "default" | "dark";

interface SectionBadgeProps {
  children: ReactNode;
  variant?: SectionBadgeVariant;
  className?: string;
}

export const SectionBadge = ({
  children,
  variant = "default",
  className,
}: SectionBadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-primary",
        variant === "default" && "bg-brand-primary/10",
        variant === "dark" && "bg-white/10",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-brand-primary" aria-hidden />
      {children}
    </span>
  );
};
