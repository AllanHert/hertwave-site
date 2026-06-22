"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WordConfig {
  text: string;
  className?: string;
}

interface TypewriterProps {
  words: WordConfig[];
  className?: string;
  cursorClassName?: string;
}

// Typewriter "wipe" (width 0 -> fit-content) disparado quando a SEÇÃO ENTRA NA
// VIEWPORT (useInView once/amount), não no load. Progressive enhancement:
// SSR / sem-JS / prefers-reduced-motion / sem IntersectionObserver = título
// VISÍVEL na hora (nunca some). Sem timeout cego (era o que disparava cedo).
export const TypewriterEffectSmooth = ({
  words,
  className,
  cursorClassName,
}: TypewriterProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [enhance, setEnhance] = useState(false);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    // só habilita o efeito se o observer existir; senão fica visível na hora
    if (typeof IntersectionObserver !== "undefined") setEnhance(true);
  }, []);

  const text = (
    <div className="whitespace-normal text-center font-heading text-[2rem] font-bold tracking-tight sm:whitespace-nowrap sm:text-4xl md:text-5xl lg:text-[3.5rem]">
      {words.map((word, idx) => (
        <span key={`word-${idx}`} className="inline-block">
          {word.text.split("").map((char, index) => (
            <span
              key={`char-${index}`}
              className={cn("text-foreground", word.className)}
            >
              {char}
            </span>
          ))}
          &nbsp;
        </span>
      ))}
    </div>
  );

  const animate = enhance && !reduce;

  return (
    <div
      ref={ref}
      className={cn(
        "flex max-w-full items-center justify-center space-x-1 overflow-hidden",
        className,
      )}
    >
      {animate ? (
        <motion.div
          className="max-w-full overflow-hidden pb-2"
          initial={{ width: "0%" }}
          animate={{ width: inView ? "fit-content" : "0%" }}
          transition={{ duration: 1.8, ease: "linear", delay: 0.2 }}
        >
          {text}
        </motion.div>
      ) : (
        <div className="max-w-full pb-2">{text}</div>
      )}

      <motion.span
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className={cn(
          "block h-6 w-[4px] shrink-0 rounded-sm bg-brand-primary sm:h-8 lg:h-10",
          cursorClassName,
        )}
      />
    </div>
  );
};
