"use client";

import { Suspense, useCallback, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ImageCard3D } from "@/components/sections/portfolio/ImageCard3D";
import { PortfolioCenterOverlay } from "@/components/sections/portfolio/PortfolioCenterOverlay";
import { PORTFOLIO_ITEMS, type PortfolioItem } from "@/content/portfolio";
import type { Dictionary } from "@/i18n/dictionaries/pt";

const REPEAT_COUNT = 8;
const RADIUS = 16;
const PARALLAX_AMPLITUDE = 0.4;
const PARALLAX_LERP = 0.05;

interface CarouselSceneProps {
  items: readonly PortfolioItem[];
  hoveredIndex: number | null;
  onHover: (index: number | null, item: PortfolioItem | null) => void;
  targetRotationRef: React.MutableRefObject<number>;
  angleStep: number;
}

const CarouselScene = ({
  items,
  hoveredIndex,
  onHover,
  targetRotationRef,
  angleStep,
}: CarouselSceneProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const currentRotation = useRef(0);

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;
    currentRotation.current +=
      (targetRotationRef.current - currentRotation.current) * PARALLAX_LERP;
    group.rotation.y = currentRotation.current;
  });

  return (
    <group ref={groupRef}>
      {items.map((item, i) => (
        <ImageCard3D
          key={`card-${i}`}
          item={item}
          radius={RADIUS}
          index={i}
          angle={i * angleStep}
          hoveredIndex={hoveredIndex}
          onHover={onHover}
        />
      ))}
    </group>
  );
};

interface Portfolio3DCarouselProps {
  dict: Dictionary;
}

export const Portfolio3DCarousel = ({ dict }: Portfolio3DCarouselProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredItem, setHoveredItem] = useState<PortfolioItem | null>(null);
  const targetRotationRef = useRef(0);

  // Itens localizados: substitui description usando o dict
  const repeatedItems = useMemo(() => {
    const localized: PortfolioItem[] = PORTFOLIO_ITEMS.map((item, i) => ({
      ...item,
      description: dict.portfolioRing.itemDescriptions[i] ?? item.description,
    }));
    const result: PortfolioItem[] = [];
    for (let r = 0; r < REPEAT_COUNT; r++) {
      for (let i = 0; i < localized.length; i++) {
        result.push(localized[i]);
      }
    }
    return result;
  }, [dict]);

  const angleStep = (Math.PI * 2) / repeatedItems.length;

  const handleHover = useCallback(
    (index: number | null, item: PortfolioItem | null) => {
      setHoveredIndex(index);
      setHoveredItem(item);
    },
    [],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const normalizedX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetRotationRef.current = normalizedX * PARALLAX_AMPLITUDE;
    },
    [],
  );

  const handleMouseLeave = useCallback(() => {
    targetRotationRef.current = 0;
  }, []);

  return (
    <div
      className="relative h-[90vh] w-full md:h-[100vh]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Canvas
        camera={{ position: [0, 18, 26], fov: 55 }}
        onCreated={({ camera }) => {
          camera.lookAt(0, 0, 0);
          camera.updateProjectionMatrix();
        }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={2} />
        <Suspense fallback={null}>
          <CarouselScene
            items={repeatedItems}
            hoveredIndex={hoveredIndex}
            onHover={handleHover}
            targetRotationRef={targetRotationRef}
            angleStep={angleStep}
          />
        </Suspense>
      </Canvas>

      <PortfolioCenterOverlay
        item={hoveredItem}
        idleText={dict.portfolioRing.idle}
        visitCta={dict.portfolioRing.visitCta}
      />
    </div>
  );
};
