import { cn } from "@/lib/utils";

interface SectionLabelProps {
  /** Índice da seção, ex.: 1 vira "(01)". */
  index: number;
  children: React.ReactNode;
  /** Para fundos escuros, passar tons claros via className. */
  className?: string;
}

/**
 * Rótulo de seção no estilo índice de estúdio: `(01) ──── SERVIÇOS` em mono.
 * Substitui as pílulas "● LABEL" repetidas (tell de template) por uma
 * assinatura editorial consistente entre as seções.
 */
export const SectionLabel = ({
  index,
  children,
  className,
}: SectionLabelProps) => (
  <span
    className={cn(
      "inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground",
      className,
    )}
  >
    <span className="text-brand-ink">
      ({String(index).padStart(2, "0")})
    </span>
    <span className="h-px w-8 bg-current opacity-30" aria-hidden />
    <span>{children}</span>
  </span>
);
