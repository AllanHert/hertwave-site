"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/i18n/dictionaries/pt";

type VisualLabels = Dictionary["servicesPage"]["visuals"];

export const SintoniaVisual = () => (
  <div className="relative flex h-full items-center justify-center">
    {[0, 1, 2, 3].map((i) => (
      <motion.div
        key={i}
        animate={{
          scale: [1, 1.4 + i * 0.2, 1],
          opacity: [0.3 - i * 0.05, 0.1, 0.3 - i * 0.05],
        }}
        transition={{
          duration: 3 + i * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.4,
        }}
        className="absolute rounded-full border border-brand-primary/30"
        style={{ width: `${80 + i * 60}px`, height: `${80 + i * 60}px` }}
      />
    ))}

    <motion.div
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="relative z-10 flex size-16 items-center justify-center rounded-full bg-brand-primary/20 backdrop-blur-sm"
    >
      <div className="size-3 rounded-full bg-brand-primary" />
    </motion.div>

    {[0, 1, 2].map((i) => (
      <motion.div
        key={`line-${i}`}
        animate={{ x: [-100, 100], opacity: [0, 1, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: i * 0.7,
          ease: "easeInOut",
        }}
        className="absolute h-px w-16 bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
        style={{ top: `${30 + i * 20}%` }}
      />
    ))}
  </div>
);

export const FrequenciaVisual = () => (
  <div className="relative flex h-full items-center justify-center">
    <div className="relative">
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-20 h-40 w-56 rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-sm"
      >
        <div className="flex gap-1.5">
          <div className="size-2 rounded-full bg-red-400/60" />
          <div className="size-2 rounded-full bg-yellow-400/60" />
          <div className="size-2 rounded-full bg-green-400/60" />
        </div>
        <div className="mt-3 space-y-2">
          <div className="h-2 w-3/4 rounded bg-brand-primary/30" />
          <div className="h-2 w-1/2 rounded bg-white/10" />
          <div className="h-2 w-2/3 rounded bg-white/10" />
          <div className="mt-3 h-12 w-full rounded bg-brand-primary/10" />
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -3, 0], x: [0, 3, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 top-4 z-10 h-40 w-56 rounded-lg border border-white/5 bg-white/[0.02]"
      />

      <div className="absolute -right-8 top-8 h-40 w-56 rounded-lg border border-white/[0.03] bg-white/[0.01]" />
    </div>

    <motion.div
      animate={{ x: [20, 60, 40, 20], y: [-20, 10, -30, -20] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="absolute z-30"
    >
      <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
        <path
          d="M1 1L1 15L5 11L9 19L12 17.5L8 10L14 10L1 1Z"
          fill="#0070f3"
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>
    </motion.div>
  </div>
);

const TERMINAL_LINES = [
  { text: "$ pnpm build", color: "text-green-400/70", delay: 0 },
  {
    text: "✓ compiled successfully",
    color: "text-emerald-400/60",
    delay: 0.5,
  },
  {
    text: "✓ lighthouse: 100/100",
    color: "text-brand-primary/70",
    delay: 1,
  },
  { text: "▶ deploying to edge...", color: "text-cyan-400/60", delay: 1.5 },
  { text: "✓ live at hertwave.com", color: "text-green-400/70", delay: 2 },
];

export const PropagacaoVisual = () => (
  <div className="relative flex h-full items-center justify-center overflow-hidden">
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="relative z-10 h-44 w-60 rounded-lg border border-white/10 bg-neutral-900/80 p-3 font-mono text-xs backdrop-blur-sm"
    >
      <div className="mb-3 flex items-center gap-1.5">
        <div className="size-2 rounded-full bg-red-400/60" />
        <div className="size-2 rounded-full bg-yellow-400/60" />
        <div className="size-2 rounded-full bg-green-400/60" />
        <span className="ml-2 text-[10px] text-neutral-500">terminal</span>
      </div>

      {TERMINAL_LINES.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: line.delay, duration: 0.3 }}
          className={`mb-1 ${line.color}`}
        >
          {line.text}
        </motion.div>
      ))}
    </motion.div>

    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        animate={{ scale: [0.8, 2.5], opacity: [0.3, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: i * 1,
          ease: "easeOut",
        }}
        className="absolute rounded-full border border-cyan-500/20"
        style={{ width: "100px", height: "100px" }}
      />
    ))}
  </div>
);

export const AmplitudeVisual = ({ labels }: { labels: VisualLabels }) => (
  <div className="relative flex h-full items-center justify-center">
    <div className="relative h-36 w-52">
      <div className="absolute inset-0 border-b border-l border-white/10">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute w-full border-t border-white/[0.05]"
            style={{ top: `${(i + 1) * 25}%` }}
          />
        ))}
      </div>

      <svg
        viewBox="0 0 200 140"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <motion.path
          d="M 0 120 Q 30 110, 50 95 T 100 60 T 150 25 T 200 5"
          stroke="#0070f3"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 2.5,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
        <motion.path
          d="M 0 120 Q 30 110, 50 95 T 100 60 T 150 25 T 200 5"
          stroke="#0070f3"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.2"
          filter="blur(4px)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 2.5,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
      </svg>

      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute right-0 top-0 size-3 rounded-full bg-brand-primary shadow-[0_0_12px_rgba(0,112,243,0.5)]"
      />
    </div>

    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="absolute right-4 top-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm"
    >
      <div className="text-[10px] text-neutral-400">{labels.conversion}</div>
      <div className="font-heading text-sm font-bold text-emerald-400">
        +340%
      </div>
    </motion.div>

    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      }}
      className="absolute bottom-4 left-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm"
    >
      <div className="text-[10px] text-neutral-400">{labels.performance}</div>
      <div className="font-heading text-sm font-bold text-brand-primary">
        100/100
      </div>
    </motion.div>
  </div>
);
