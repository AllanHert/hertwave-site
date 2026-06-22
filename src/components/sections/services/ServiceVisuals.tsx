"use client";

import { motion } from "framer-motion";
import { Layers, Palette, TrendingUp } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/pt";

type VisualLabels = Dictionary["servicesPage"]["visuals"];

export const WebDesignVisual = () => (
  <div className="flex h-full items-center justify-center p-6">
    <div className="relative w-full max-w-[280px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-xl bg-white/20 p-4 shadow-lg backdrop-blur-sm"
      >
        <div className="mb-3 flex items-center gap-2">
          <div className="size-2.5 rounded-full bg-white/60" />
          <div className="size-2.5 rounded-full bg-white/40" />
          <div className="size-2.5 rounded-full bg-white/30" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-3/4 rounded-full bg-white/40" />
          <div className="h-3 w-1/2 rounded-full bg-white/30" />
          <div className="mt-4 h-20 rounded-lg bg-white/15" />
          <div className="flex gap-2">
            <div className="h-8 flex-1 rounded-md bg-white/25" />
            <div className="h-8 flex-1 rounded-md bg-white/15" />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="absolute -right-4 -top-4 rounded-lg bg-white/25 p-3 shadow-lg backdrop-blur-sm"
      >
        <Palette className="size-6 text-white" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="absolute -bottom-3 -left-3 flex gap-1.5 rounded-full bg-white/20 px-3 py-2 backdrop-blur-sm"
      >
        <div className="size-4 rounded-full bg-blue-400" />
        <div className="size-4 rounded-full bg-cyan-400" />
        <div className="size-4 rounded-full bg-violet-400" />
        <div className="size-4 rounded-full bg-emerald-400" />
      </motion.div>
    </div>
  </div>
);

export const WebDevVisual = () => (
  <div className="flex h-full items-center justify-center p-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-[280px] rounded-xl bg-black/30 p-4 font-mono text-xs shadow-lg backdrop-blur-sm"
    >
      <div className="mb-3 flex items-center gap-2">
        <div className="size-2.5 rounded-full bg-red-400/80" />
        <div className="size-2.5 rounded-full bg-yellow-400/80" />
        <div className="size-2.5 rounded-full bg-green-400/80" />
        <span className="ml-2 text-[10px] text-white/40">terminal</span>
      </div>

      <div className="space-y-1.5 text-white/80">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-cyan-300">const</span>{" "}
          <span className="text-blue-300">site</span>{" "}
          <span className="text-white/50">=</span>{" "}
          <span className="text-emerald-300">await</span>{" "}
          <span className="text-yellow-300">build</span>
          <span className="text-white/50">()</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-white/40">{"// Lighthouse: "}</span>
          <span className="font-bold text-emerald-400">100</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
        >
          <span className="text-cyan-300">deploy</span>
          <span className="text-white/50">(</span>
          <span className="text-orange-300">&quot;production&quot;</span>
          <span className="text-white/50">)</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mt-3 flex items-center gap-2"
        >
          <span className="text-emerald-400">✓</span>
          <span className="text-emerald-300/80">Deploy successful</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-4 flex justify-between border-t border-white/10 pt-3"
      >
        <div className="text-center">
          <div className="text-lg font-bold text-emerald-400">90+</div>
          <div className="text-[9px] text-white/40">Lighthouse</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-cyan-400">&lt;1s</div>
          <div className="text-[9px] text-white/40">LCP</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-blue-400">0</div>
          <div className="text-[9px] text-white/40">CLS</div>
        </div>
      </motion.div>
    </motion.div>
  </div>
);

export const BrandingVisual = ({ labels }: { labels: VisualLabels }) => (
  <div className="flex h-full items-center justify-center p-6">
    <div className="w-full max-w-[260px] space-y-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center rounded-xl bg-white/15 p-6 backdrop-blur-sm"
      >
        <div className="flex items-center gap-3">
          <Layers className="size-10 text-white" />
          <div>
            <div className="text-lg font-bold text-white">{labels.brand}</div>
            <div className="text-xs text-white/50">{labels.brandIdentity}</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex gap-3"
      >
        <div className="flex-1 rounded-lg bg-white/10 p-3 text-center">
          <div className="text-2xl font-bold text-white">Aa</div>
          <div className="text-[9px] text-white/40">Display</div>
        </div>
        <div className="flex-1 rounded-lg bg-white/10 p-3 text-center">
          <div className="text-2xl text-white/80">Aa</div>
          <div className="text-[9px] text-white/40">Body</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex gap-2"
      >
        {[
          "bg-blue-500",
          "bg-indigo-500",
          "bg-slate-800",
          "bg-white",
          "bg-gray-200",
        ].map((color, i) => (
          <motion.div
            key={color}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6 + i * 0.1 }}
            className={`${color} h-10 flex-1 rounded-lg shadow-sm first:rounded-l-xl last:rounded-r-xl`}
          />
        ))}
      </motion.div>
    </div>
  </div>
);

export const StrategyVisual = ({ labels }: { labels: VisualLabels }) => (
  <div className="flex h-full items-center justify-center p-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-[280px] space-y-3"
    >
      <div className="rounded-xl bg-white/15 p-4 backdrop-blur-sm">
        <div className="mb-3 text-xs font-medium text-white/60">
          {labels.conversions}
        </div>
        <div className="flex h-24 items-end gap-2">
          {[40, 55, 35, 70, 60, 85, 95].map((bar, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${bar}%` }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-white/20 to-white/60"
            />
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="flex-1 rounded-lg bg-white/10 p-3 text-center backdrop-blur-sm"
        >
          <div className="text-xl font-bold text-white">+340%</div>
          <div className="text-[9px] text-white/40">{labels.traffic}</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.0 }}
          className="flex-1 rounded-lg bg-white/10 p-3 text-center backdrop-blur-sm"
        >
          <div className="text-xl font-bold text-white">4.2x</div>
          <div className="text-[9px] text-white/40">ROI</div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="flex items-center justify-center gap-2 rounded-lg bg-emerald-500/20 px-3 py-2"
      >
        <TrendingUp className="size-4 text-emerald-300" />
        <span className="text-xs font-medium text-emerald-300">
          {labels.consistentGrowth}
        </span>
      </motion.div>
    </motion.div>
  </div>
);
