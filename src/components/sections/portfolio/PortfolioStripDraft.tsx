"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Grain } from "@/components/shared/Grain";
import {
  HOME_PORTFOLIO,
  type HomePortfolioItem,
} from "@/content/portfolio-home";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const REVEAL_SPEED = 250; // px/s rendido (legível, constante)

interface CardProps {
  item: HomePortfolioItem;
  isActive: boolean;
  anyActive: boolean;
  coarse: boolean;
  locale: Locale;
  /** transform-origin do scale, pra o card das pontas não estourar a borda. */
  origin: string;
  onActivate: () => void;
  onDeactivate: () => void;
  onToggle: () => void;
}

const BrowserCard = ({
  item,
  isActive,
  anyActive,
  coarse,
  locale,
  origin,
  onActivate,
  onDeactivate,
  onToggle,
}: CardProps) => {
  const reduce = useReducedMotion();
  const isTall = item.fullHeight > item.fullWidth * 1.4;
  const isLink = item.href !== "#";
  const domain = isLink ? item.href.replace(/^https?:\/\//, "") : "preview";

  const articleRef = useRef<HTMLElement | null>(null);
  const setArticleRef = (el: HTMLElement | null) => {
    articleRef.current = el;
  };
  const windowRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const [loadFull, setLoadFull] = useState(false);

  const y = useMotionValue(0);

  // LCP: só carrega o full quando o card chega perto do viewport.
  useEffect(() => {
    const el = articleRef.current;
    if (!el || loadFull) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setLoadFull(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loadFull]);

  // mede o curso de scroll do preview
  useEffect(() => {
    const measure = () => {
      const w = windowRef.current;
      const inner = innerRef.current;
      if (w && inner) {
        setMaxScroll(Math.max(0, inner.offsetHeight - w.clientHeight));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (windowRef.current) ro.observe(windowRef.current);
    if (innerRef.current) ro.observe(innerRef.current);
    return () => ro.disconnect();
  }, [loadFull]);

  // autoplay a velocidade CONSTANTE (legível) enquanto ativo; volta ao topo ao sair.
  useEffect(() => {
    if (!isTall || reduce || maxScroll <= 0) return;
    if (isActive) {
      const dur = maxScroll / REVEAL_SPEED;
      const controls = animate(y, -maxScroll, {
        duration: dur,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: 0.6,
      });
      return () => controls.stop();
    }
    const controls = animate(y, 0, { duration: 0.5, ease: "easeOut" });
    return () => controls.stop();
  }, [isActive, isTall, reduce, maxScroll, y]);

  const cardScale = isActive ? (coarse ? 1 : 1.12) : anyActive ? 0.96 : 1;

  const inner = (
    <>
      <motion.div
        className={`overflow-hidden rounded-lg border border-border bg-card transition-shadow duration-300 ${
          isActive ? "shadow-card-hover" : "shadow-card"
        }`}
        animate={{ scale: cardScale }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        style={{ transformOrigin: origin }}
      >
        <div className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2">
          <span className="size-2 rounded-full bg-border" aria-hidden />
          <span className="size-2 rounded-full bg-border" aria-hidden />
          <span className="size-2 rounded-full bg-border" aria-hidden />
          <span
            aria-hidden
            className="ml-2 truncate font-mono text-[10px] text-muted-foreground"
          >
            {domain}
          </span>
        </div>

        <motion.div
          ref={windowRef}
          className="relative overflow-hidden bg-background"
          animate={{ height: coarse && isActive ? "24rem" : "16rem" }}
          transition={{ type: "spring", stiffness: 200, damping: 30 }}
        >
          <Image
            src={item.thumb}
            fill
            alt=""
            aria-hidden
            className="object-cover object-top"
            sizes="(max-width: 640px) 19rem, 23rem"
          />
          {isTall && loadFull && (
            <motion.div
              ref={innerRef}
              style={{ y }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-x-0 top-0 will-change-transform"
            >
              <Image
                src={item.full}
                width={item.fullWidth}
                height={item.fullHeight}
                alt={item.title}
                loading="lazy"
                className="h-auto w-full"
                sizes="(max-width: 640px) 19rem, 23rem"
              />
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ opacity: anyActive && !isActive ? 0.55 : 1 }}
        className="mt-3 flex items-baseline justify-between gap-3"
      >
        <span className="font-heading text-base font-semibold text-foreground">
          {item.title}
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {item.category[locale]}
        </span>
      </motion.div>
    </>
  );

  const label = `${item.title}, ${item.category[locale]}${item.real ? "" : " (rascunho)"}`;
  const shared = {
    ref: setArticleRef,
    className:
      "group relative block w-[19rem] shrink-0 text-left sm:w-[23rem]",
  } as const;
  const visitar = isLink && (
    <Link
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink"
      aria-label={`Visitar ${item.title}`}
    >
      Visitar <ArrowUpRight className="size-3.5" aria-hidden />
    </Link>
  );

  if (coarse) {
    return (
      <motion.div
        {...shared}
        style={{ zIndex: isActive ? 30 : 1 }}
        animate={{ opacity: anyActive && !isActive ? 0.55 : 1 }}
      >
        {!item.real && <RascunhoTag />}
        <button
          type="button"
          className="block w-full text-left"
          onClick={() => {
            setLoadFull(true);
            onToggle();
          }}
          aria-expanded={isActive}
          aria-label={`${label}, tocar para pré-visualizar`}
        >
          {inner}
        </button>
        {isActive && visitar}
      </motion.div>
    );
  }

  const handlers = {
    onMouseEnter: () => {
      setLoadFull(true);
      onActivate();
    },
    onMouseLeave: onDeactivate,
    onFocus: onActivate,
    onBlur: onDeactivate,
  };

  if (isLink) {
    return (
      <motion.div
        {...shared}
        style={{ zIndex: isActive ? 30 : 1 }}
        animate={{ opacity: anyActive && !isActive ? 0.55 : 1 }}
      >
        {!item.real && <RascunhoTag />}
        <Link
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          aria-label={`${label}, abrir site`}
          draggable={false}
          {...handlers}
        >
          {inner}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      {...shared}
      tabIndex={0}
      role="group"
      aria-label={label}
      style={{ zIndex: isActive ? 30 : 1 }}
      animate={{ opacity: anyActive && !isActive ? 0.55 : 1 }}
      {...handlers}
    >
      {!item.real && <RascunhoTag />}
      {inner}
    </motion.div>
  );
};

const RascunhoTag = () => (
  <span
    aria-hidden
    className="absolute right-2 top-2 z-10 rounded-sm bg-foreground/70 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-background"
  >
    rascunho
  </span>
);

interface PortfolioStripDraftProps {
  dict: Dictionary;
  locale: Locale;
}

export const PortfolioStripDraft = ({
  dict,
  locale,
}: PortfolioStripDraftProps) => {
  const [active, setActive] = useState<string | null>(null);
  const [coarse, setCoarse] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [bounds, setBounds] = useState({ min: 0, step: 360 });
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setCoarse(mq.matches);
    const on = (e: MediaQueryListEvent) => setCoarse(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current;
      const track = trackRef.current;
      if (!vp || !track) return;
      const min = Math.min(0, vp.clientWidth - track.scrollWidth);
      const card = track.firstElementChild as HTMLElement | null;
      const step = card ? card.offsetWidth + 24 : 360;
      setBounds({ min, step });
      if (x.get() < min) x.set(min);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [x]);

  useEffect(() => {
    const update = (v: number) =>
      setEdge({ start: v >= -1, end: v <= bounds.min + 1 });
    update(x.get());
    const unsub = x.on("change", update);
    return () => unsub();
  }, [x, bounds.min]);

  const clamp = (v: number) => Math.max(bounds.min, Math.min(0, v));
  const go = (dir: -1 | 1) => {
    animate(x, clamp(x.get() - dir * bounds.step), {
      type: "spring",
      stiffness: 260,
      damping: 36,
    });
  };
  const snap = () => {
    const i = Math.round(-x.get() / bounds.step);
    animate(x, clamp(-i * bounds.step), {
      type: "spring",
      stiffness: 280,
      damping: 38,
    });
  };

  const anyActive = active !== null;

  return (
    <section className="relative bg-background py-24 md:py-32">
      <Grain className="opacity-[0.04] mix-blend-multiply" />
      <Container className="relative">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <SectionLabel index={2}>{dict.nav.portfolio}</SectionLabel>
            <h2 className="mt-6 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {dict.portfolioPreview.headingPrefix}{" "}
              <span className="text-brand-secondary">
                {dict.portfolioPreview.headingHighlight}
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground sm:inline">
              {coarse ? dict.portfolioPreview.ctaTouch : dict.portfolioPreview.cta}
            </span>
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={edge.start}
              aria-label="Anterior"
              className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brand-primary hover:text-brand-primary disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={edge.end}
              aria-label="Próximo"
              className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brand-primary hover:text-brand-primary disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground"
            >
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </Container>

      {/* viewport: clipa horizontal mas deixa o card ativo crescer na vertical */}
      <Container className="relative mt-12">
        <div ref={viewportRef} className="overflow-x-clip overflow-y-visible py-10">
          <motion.div
            ref={trackRef}
            className="flex cursor-grab gap-6 active:cursor-grabbing"
            style={{ x }}
            drag="x"
            dragConstraints={{ left: bounds.min, right: 0 }}
            dragElastic={0.08}
            onDragEnd={snap}
          >
            {HOME_PORTFOLIO.map((item, i) => (
              <BrowserCard
                key={item.slug}
                item={item}
                isActive={active === item.slug}
                anyActive={anyActive}
                coarse={coarse}
                locale={locale}
                origin={
                  i === 0
                    ? "left center"
                    : i === HOME_PORTFOLIO.length - 1
                      ? "right center"
                      : "center"
                }
                onActivate={() => setActive(item.slug)}
                onDeactivate={() =>
                  setActive((cur) => (cur === item.slug ? null : cur))
                }
                onToggle={() =>
                  setActive((cur) => (cur === item.slug ? null : item.slug))
                }
              />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
