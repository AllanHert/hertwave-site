"use client";

import { useEffect, useState, type RefObject } from "react";
import {
  motion,
  useSpring,
  type MotionValue,
} from "framer-motion";

interface ParticleData {
  top: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

const PARTICLE_COUNT = 180;
const INFLUENCE_RADIUS = 500;
const FORCE_SCALE = 0.8;
export const OUTSIDE_SENTINEL = -99999;

const generateParticles = (count: number): ParticleData[] =>
  Array.from({ length: count }, () => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: 2 + Math.random() * 3,
    duration: 3 + Math.random() * 3,
    delay: Math.random() * 5,
  }));

interface StarParticleProps {
  data: ParticleData;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  containerRef: RefObject<HTMLDivElement | null>;
}

const StarParticle = ({
  data,
  mouseX,
  mouseY,
  containerRef,
}: StarParticleProps) => {
  const springConfig = { stiffness: 100, damping: 15, mass: 0.1 };
  const springX = useSpring(0, springConfig);
  const springY = useSpring(0, springConfig);

  useEffect(() => {
    const update = () => {
      const container = containerRef.current;
      if (!container) return;
      const mx = mouseX.get();
      const my = mouseY.get();
      if (mx < -1000 || my < -1000) {
        springX.set(0);
        springY.set(0);
        return;
      }
      const rect = container.getBoundingClientRect();
      const starX = rect.left + (data.left / 100) * rect.width;
      const starY = rect.top + (data.top / 100) * rect.height;
      const deltaX = mx - starX;
      const deltaY = my - starY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      if (distance < INFLUENCE_RADIUS) {
        const force = 1 - distance / INFLUENCE_RADIUS;
        springX.set(deltaX * force * FORCE_SCALE);
        springY.set(deltaY * force * FORCE_SCALE);
      } else {
        springX.set(0);
        springY.set(0);
      }
    };
    const unsubX = mouseX.on("change", update);
    const unsubY = mouseY.on("change", update);
    return () => {
      unsubX();
      unsubY();
    };
  }, [mouseX, mouseY, data, containerRef, springX, springY]);

  return (
    <motion.div
      className="absolute rounded-full bg-[#003d99]"
      style={{
        top: `${data.top}%`,
        left: `${data.left}%`,
        width: `${data.size}px`,
        height: `${data.size}px`,
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0.6 }}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{
        duration: data.duration,
        repeat: Infinity,
        delay: data.delay,
      }}
    />
  );
};

interface StarfieldProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  containerRef: RefObject<HTMLDivElement | null>;
}

export const Starfield = ({
  mouseX,
  mouseY,
  containerRef,
}: StarfieldProps) => {
  // Particles geradas client-side no mount pra evitar hydration
  // mismatch (Math.random divergiria entre SSR e CSR).
  const [particles, setParticles] = useState<ParticleData[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setParticles(generateParticles(PARTICLE_COUNT));
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((data, i) => (
        <StarParticle
          key={i}
          data={data}
          mouseX={mouseX}
          mouseY={mouseY}
          containerRef={containerRef}
        />
      ))}
    </div>
  );
};
