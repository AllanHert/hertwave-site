"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMG_HEIGHT, IMG_WIDTH } from "@/content/portfolio";

export interface CardTarget {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
}

interface FlipCardProps {
  image: string;
  href: string;
  alt: string;
  target: CardTarget;
  priority?: boolean;
}

const BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wgARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/AB//xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAECAQE/AB//xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAEDAQE/AB//2Q==";

export const FlipCard = ({
  image,
  href,
  alt,
  target,
  priority = false,
}: FlipCardProps) => {
  return (
    <motion.div
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotation,
        scale: target.scale,
        opacity: target.opacity,
      }}
      transition={{ type: "spring", stiffness: 40, damping: 15 }}
      style={{
        position: "absolute",
        width: IMG_WIDTH,
        height: IMG_HEIGHT,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className="group cursor-pointer"
    >
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir ${alt} em nova aba`}
        className="relative block h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        transition={{
          duration: 0.6,
          type: "spring",
          stiffness: 260,
          damping: 20,
        }}
        whileHover={{ rotateY: 180 }}
      >
        <div
          className="absolute inset-0 overflow-hidden rounded-xl bg-muted shadow-lg"
          style={{ backfaceVisibility: "hidden" }}
        >
          <Image
            src={image}
            alt={alt}
            width={IMG_WIDTH}
            height={IMG_HEIGHT}
            sizes={`${IMG_WIDTH}px`}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
        </div>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-xl border border-foreground/20 bg-foreground p-2 shadow-lg"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <p className="mb-1 text-[8px] font-bold uppercase tracking-widest text-brand-primary">
            Ver
          </p>
          <p className="text-center text-[10px] font-medium leading-tight text-background">
            {alt}
          </p>
        </div>
      </motion.a>
    </motion.div>
  );
};
