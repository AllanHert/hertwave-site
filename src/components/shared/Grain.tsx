import { cn } from "@/lib/utils";

interface GrainProps {
  /**
   * Classe extra para posição, opacidade e blend. Padrão pensado para fundo
   * escuro (hero). Em seções claras, usar `mix-blend-multiply` e opacidade ~3-5%.
   */
  className?: string;
}

/**
 * Overlay de grão estático (feTurbulence). "Felt, not seen": fica entre 3% e 8%.
 * Estático de propósito (sem animação) - não compete com o resto e respeita
 * prefers-reduced-motion por natureza.
 */
export const Grain = ({ className }: GrainProps) => (
  <div
    aria-hidden
    className={cn(
      "bg-grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-soft-light",
      className,
    )}
  />
);
