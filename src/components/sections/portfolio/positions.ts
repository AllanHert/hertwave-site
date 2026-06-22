import type { CardTarget } from "@/components/sections/portfolio/FlipCard";
import { TOTAL_IMAGES } from "@/content/portfolio";

const lerp = (a: number, b: number, t: number) => a * (1 - t) + b * t;

export interface ScatterPosition {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
}

interface ContainerSize {
  width: number;
  height: number;
}

interface TargetArgs {
  index: number;
  introValue: number;
  containerSize: ContainerSize;
  scatter: ScatterPosition;
}

const LINE_SPACING = 70;

export const createScatterPositions = (count: number): ScatterPosition[] =>
  Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * 1500,
    y: (Math.random() - 0.5) * 1000,
    rotation: (Math.random() - 0.5) * 180,
    scale: 0.6,
    opacity: 0,
  }));

export const computeCardTarget = ({
  index,
  introValue,
  containerSize,
  scatter,
}: TargetArgs): CardTarget => {
  const lineTotalWidth = TOTAL_IMAGES * LINE_SPACING;
  const lineX = index * LINE_SPACING - lineTotalWidth / 2;

  // Phase 1: scatter → line (introValue 0 → 0.5)
  if (introValue < 0.5) {
    const t = introValue * 2;
    return {
      x: lerp(scatter.x, lineX, t),
      y: lerp(scatter.y, 0, t),
      rotation: lerp(scatter.rotation, 0, t),
      scale: lerp(0.6, 1, t),
      opacity: lerp(0, 1, t),
    };
  }

  // Phase 2: line → circle (introValue 0.5 → 1), depois estável.
  // Raio maior pra garantir espaço confortável pro texto central sem
  // que cards colidam com a headline.
  const minDimension = Math.min(containerSize.width, containerSize.height);
  const circleRadius = Math.min(minDimension * 0.48, 380);
  const circleAngle = (index / TOTAL_IMAGES) * 360;
  const circleRad = (circleAngle * Math.PI) / 180;
  const circleX = Math.cos(circleRad) * circleRadius;
  const circleY = Math.sin(circleRad) * circleRadius;

  const t = Math.min((introValue - 0.5) * 2, 1);
  return {
    x: lerp(lineX, circleX, t),
    y: lerp(0, circleY, t),
    // Rotação sutil por card (variação baseada na rotação do scatter)
    rotation: lerp(0, scatter.rotation * 0.2, t),
    scale: 1.1,
    opacity: 1,
  };
};
