"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  kineticFragmentShader,
  kineticVertexShader,
} from "@/components/sections/services/kineticShaders";
import { cn } from "@/lib/utils";

interface KineticFieldProps {
  /** Indice do servico ativo (0..n-1), lido a cada frame e suavizado. */
  activeRef: React.RefObject<number>;
  count: number;
  className?: string;
}

/**
 * Canvas persistente (raw THREE, mesmo padrao do GLSLHills do hero): renderer
 * criado uma vez, frameloop pausado por IntersectionObserver, reduced-motion =
 * 1 frame, cleanup dispoe tudo. Quad fullscreen + ShaderMaterial.
 */
export const KineticField = ({ activeRef, count, className }: KineticFieldProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const uniforms = {
      uTime: { value: 0 },
      uActive: { value: 0 },
      uCount: { value: count },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uAspect: { value: 1 },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: kineticVertexShader,
      fragmentShader: kineticFragmentShader,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const pointerTarget = new THREE.Vector2(0.5, 0.5);
    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerTarget.set(
        (e.clientX - rect.left) / rect.width,
        1 - (e.clientY - rect.top) / rect.height,
      );
    };
    window.addEventListener("pointermove", onPointer);

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      uniforms.uAspect.value = w / h;
    };
    resize();
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const render = () => {
      uniforms.uTime.value += clock.getDelta();
      uniforms.uActive.value +=
        (activeRef.current - uniforms.uActive.value) * 0.06;
      uniforms.uPointer.value.lerp(pointerTarget, 0.08);
      renderer.render(scene, camera);
    };
    const loop = () => {
      render();
      rafId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) {
          render();
          return;
        }
        if (entry.isIntersecting && rafId === 0) {
          rafId = requestAnimationFrame(loop);
        } else if (!entry.isIntersecting && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    if (reduced) render();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [activeRef, count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      role="presentation"
      className={cn("block size-full", className)}
    />
  );
};
