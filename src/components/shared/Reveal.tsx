"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** "fade" = opacity + y; "mask" = sobe de trás de uma máscara (overflow-hidden). */
  variant?: "fade" | "mask";
  y?: number;
  delay?: number;
  duration?: number;
}

/**
 * Reveal on-view com PROGRESSIVE ENHANCEMENT: o conteúdo é VISÍVEL por padrão
 * (SSR / sem-JS / prefers-reduced-motion). O estado escondido só é aplicado
 * depois de montar no cliente, e a revelação dispara por IntersectionObserver
 * (useInView, amount-based) com fallback por timeout caso o observer não fire.
 * Assim a animação nunca esconde conteúdo permanentemente (corrige o CTA).
 *
 * Uso só ABAIXO da dobra (o gate de mount causaria um flash acima da dobra).
 */
export const Reveal = ({
  children,
  className,
  variant = "fade",
  y = 16,
  delay = 0,
  duration = 0.7,
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [forced, setForced] = useState(false);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setForced(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // visível, sem animação: SSR, sem-JS e reduced-motion
  if (!mounted || reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  const show = inView || forced;

  if (variant === "mask") {
    return (
      <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
        <motion.div
          initial={{ y: "115%" }}
          animate={{ y: show ? 0 : "115%" }}
          transition={{ duration: 0.9, ease: EASE, delay }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : y }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
};
