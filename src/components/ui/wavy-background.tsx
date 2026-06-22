"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createNoise3D } from "simplex-noise";
import { cn } from "@/lib/utils";

interface WavyBackgroundProps {
  children?: ReactNode;
  className?: string;
  containerClassName?: string;
  colors?: readonly string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
}

const DEFAULT_WAVE_COLORS: readonly string[] = [
  "#0070f3",
  "#38bdf8",
  "#06b6d4",
  "#6366f1",
  "#0070f3",
];

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  waveWidth,
  backgroundFill,
  blur = 10,
  speed = "slow",
  waveOpacity = 0.5,
}: WavyBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationId = useRef<number>(0);

  const getSpeed = useCallback(() => {
    switch (speed) {
      case "slow":
        return 0.001;
      case "fast":
        return 0.002;
      default:
        return 0.001;
    }
  }, [speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const noise = createNoise3D();
    const waveColors = colors ?? DEFAULT_WAVE_COLORS;

    // Canvas = largura do container x altura do viewport (sticky top-0). Mede
    // DEPOIS do layout (double-rAF) e re-mede via ResizeObserver: medido cedo
    // demais (1o paint), pintava torto/estatico ate um resize manual.
    let w = 0;
    let h = 0;
    let nt = 0;

    const resize = () => {
      ctx.canvas.width = container.clientWidth;
      ctx.canvas.height = window.innerHeight;
      ctx.filter = `blur(${blur}px)`;
      w = ctx.canvas.width;
      h = ctx.canvas.height;
    };

    resize();
    requestAnimationFrame(() => requestAnimationFrame(resize));

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("resize", resize);

    const drawWave = (n: number) => {
      nt += getSpeed();
      for (let i = 0; i < n; i++) {
        ctx.beginPath();
        ctx.lineWidth = waveWidth ?? 50;
        ctx.strokeStyle = waveColors[i % waveColors.length];
        // distribui as ondas pela ALTURA toda (nao so no centro) pra o fundo
        // cobrir a primeira secao inteira, nao so uma faixa central.
        const baseline = (h * (i + 1)) / (n + 1);
        for (let x = 0; x < w; x += 5) {
          const y = noise(x / 800, 0.3 * i, nt) * 100;
          ctx.lineTo(x, y + baseline);
        }
        ctx.stroke();
        ctx.closePath();
      }
    };

    const render = () => {
      ctx.fillStyle = backgroundFill ?? "white";
      ctx.globalAlpha = waveOpacity;
      ctx.fillRect(0, 0, w, h);
      drawWave(5);
      animationId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId.current);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [blur, waveOpacity, backgroundFill, colors, waveWidth, getSpeed]);

  const [isSafari, setIsSafari] = useState(false);
  useEffect(() => {
    setIsSafari(
      typeof window !== "undefined" &&
        navigator.userAgent.includes("Safari") &&
        !navigator.userAgent.includes("Chrome"),
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("relative isolate min-h-screen", containerClassName)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          id="wavy-bg-canvas"
          className="sticky top-0 block h-screen w-full"
          style={isSafari ? { filter: `blur(${blur}px)` } : undefined}
        />
      </div>
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
};
