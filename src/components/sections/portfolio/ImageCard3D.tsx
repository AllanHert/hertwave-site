"use client";

import { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import type { PortfolioItem } from "@/content/portfolio";

// ⚠️ NÃO MUDAR estes valores - estão calibrados com Portfolio3DCarousel.tsx
const CARD_WIDTH = 2.2;
const CARD_HEIGHT = 1.4;

interface ImageCard3DProps {
  item: PortfolioItem;
  radius: number;
  index: number;
  angle: number;
  hoveredIndex: number | null;
  onHover: (index: number | null, item: PortfolioItem | null) => void;
}

export const ImageCard3D = ({
  item,
  radius,
  index,
  angle,
  hoveredIndex,
  onHover,
}: ImageCard3DProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, item.image);

  const isHovered = hoveredIndex === index;
  const isAnyHovered = hoveredIndex !== null;

  // =============================================
  // POSIÇÃO: cos para X, sin para Z
  // Ângulo 0 = direita (3h), cresce anti-horário
  // =============================================
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;

  // =============================================
  // ROTAÇÃO TANGENCIAL: rotation.y = -angle
  //
  // Prova matemática (NÃO mudar):
  // Tangente no ponto (R·cos(θ), 0, R·sin(θ)) = (-sin(θ), 0, cos(θ))
  // Plane default face direction = (0, 0, 1)
  // rotation.y = α roda pra (sin(α), 0, cos(α))
  // Com α = -θ: face = (-sin(θ), 0, cos(θ)) = tangente ✓
  //
  // Testado nos 4 quadrantes:
  // θ=0:    face=(0,0,1)    tangente=(0,0,1)    ✓
  // θ=π/2:  face=(-1,0,0)   tangente=(-1,0,0)   ✓
  // θ=π:    face=(0,0,-1)   tangente=(0,0,-1)    ✓
  // θ=3π/2: face=(1,0,0)    tangente=(1,0,0)     ✓
  // =============================================
  const tangentRotation = -angle;

  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const targetY = isHovered ? 0.5 : 0;
    const targetScale = isHovered ? 1.25 : 1;
    mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 0.1);
    mesh.scale.x = THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.1);
    mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScale, 0.1);
  });

  return (
    <mesh
      ref={meshRef}
      position={[x, 0, z]}
      rotation={[0, tangentRotation, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(index, item);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null, null);
        document.body.style.cursor = "default";
      }}
      onClick={() => window.open(item.href, "_blank", "noopener,noreferrer")}
    >
      <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
      <meshBasicMaterial
        map={texture}
        toneMapped={false}
        side={THREE.DoubleSide}
        transparent
        opacity={isAnyHovered && !isHovered ? 0.35 : 1}
      />
    </mesh>
  );
};
