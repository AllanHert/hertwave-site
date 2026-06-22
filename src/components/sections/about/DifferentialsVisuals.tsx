"use client";

import type { Dictionary } from "@/i18n/dictionaries/pt";

export const CodeVisual = () => (
  <div className="mt-6 select-none rounded-lg bg-foreground/5 p-4 font-mono text-xs leading-relaxed text-muted-foreground">
    <span className="text-brand-primary">const</span> site ={" "}
    <span className="text-brand-primary">await</span> hertwave.
    <span className="text-brand-secondary">build</span>({"{"}
    <br />
    &nbsp;&nbsp;framework: <span className="text-green-600">
      &apos;next.js&apos;
    </span>
    ,<br />
    &nbsp;&nbsp;typescript: <span className="text-brand-primary">true</span>,
    <br />
    &nbsp;&nbsp;performance: <span className="text-green-600">
      &apos;90+&apos;
    </span>
    ,<br />
    {"}"})
  </div>
);

interface LighthouseVisualProps {
  labels: Dictionary["lighthouse"];
}

export const LighthouseVisual = ({ labels }: LighthouseVisualProps) => {
  const metrics = [
    { label: labels.performance, score: 98 },
    { label: labels.seo, score: 100 },
    { label: labels.accessibility, score: 95 },
  ];

  return (
    <div className="mt-6 flex items-center gap-5">
      {metrics.map((item) => (
        <div key={item.label} className="flex flex-col items-center gap-1.5">
          <div className="relative flex size-20 items-center justify-center">
            <svg className="size-20 -rotate-90" viewBox="0 0 56 56">
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="4"
              />
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#22C55E"
                strokeWidth="4"
                strokeDasharray={`${(item.score / 100) * 150.8} 150.8`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-base font-semibold text-foreground">
              {item.score}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">{item.label}</span>
        </div>
      ))}
    </div>
  );
};
