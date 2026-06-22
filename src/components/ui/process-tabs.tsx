"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ProcessTab {
  id: string;
  number: string;
  title: string;
  content: ReactNode;
}

interface ProcessTabsProps {
  tabs: ProcessTab[];
  containerClassName?: string;
  tabClassName?: string;
  activeTabClassName?: string;
  contentClassName?: string;
}

export const ProcessTabs = ({
  tabs,
  containerClassName,
  tabClassName,
  activeTabClassName,
  contentClassName,
}: ProcessTabsProps) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="w-full">
      <div
        className={cn(
          "relative flex flex-wrap items-center justify-center gap-2 sm:gap-4",
          containerClassName,
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn(
              "relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-neutral-400 transition-colors duration-200 hover:text-white",
              tabClassName,
            )}
          >
            {activeTab.id === tab.id && (
              <motion.div
                layoutId="activeProcessTab"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                className={cn(
                  "absolute inset-0 rounded-full border border-white/20 bg-white/10",
                  activeTabClassName,
                )}
              />
            )}

            <span
              className={cn(
                "relative z-10 font-mono text-xs",
                activeTab.id === tab.id
                  ? "text-brand-primary"
                  : "text-neutral-500",
              )}
            >
              {tab.number}
            </span>
            <span
              className={cn(
                "relative z-10 font-heading",
                activeTab.id === tab.id ? "text-white" : "",
              )}
            >
              {tab.title}
            </span>
          </button>
        ))}
      </div>

      <div
        className={cn(
          "relative mt-12 min-h-[400px] md:mt-16 md:min-h-[450px]",
          contentClassName,
        )}
        style={{ perspective: "1000px" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 30, rotateX: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, rotateX: 8, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {activeTab.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
