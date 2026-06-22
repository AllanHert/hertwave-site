"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  hillsFragmentShader,
  hillsVertexShader,
} from "@/components/sections/hero/hillsShaders";
import { cn } from "@/lib/utils";

interface GLSLHillsProps {
  cameraZ?: number;
  planeSize?: number;
  speed?: number;
  className?: string;
}

export const GLSLHills = ({
  cameraZ = 125,
  planeSize = 256,
  speed = 0.5,
  className,
}: GLSLHillsProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
    });
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight || 1,
      1,
      10000,
    );
    camera.position.set(0, 20, cameraZ);
    camera.lookAt(new THREE.Vector3(0, 22, 0));

    const geometry = new THREE.PlaneGeometry(
      planeSize,
      planeSize,
      planeSize,
      planeSize,
    );
    const uniforms = { time: { value: 0 } };
    const material = new THREE.RawShaderMaterial({
      uniforms,
      vertexShader: hillsVertexShader,
      fragmentShader: hillsFragmentShader,
      transparent: true,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const clock = new THREE.Clock();

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const loop = () => {
      uniforms.time.value += clock.getDelta() * speed;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(loop);
    };

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [cameraZ, planeSize, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      role="presentation"
      className={cn("block size-full", className)}
    />
  );
};
