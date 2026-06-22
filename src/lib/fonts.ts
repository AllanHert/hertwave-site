import { Fraunces } from "next/font/google";
import localFont from "next/font/local";

/**
 * Sistema tipográfico do site (anti-slop, tier-4).
 *
 * Trio: display serif editorial + neutra grotesca + mono funcional.
 *
 * FALLBACK GRÁTIS / SELF-HOST (atual): Fraunces + General Sans + Geist Mono.
 * O look editorial pleno vem ao licenciar PP Editorial New (Pangram Pangram):
 * basta trocar `fontDisplay` por um `localFont` apontando pros .woff2 da PP,
 * mantendo a variável `--font-heading`. Nenhuma outra mudança de CSS é necessária.
 */

// Display - serif editorial (aproxima PP Editorial New). Pesos ESTÁTICOS (só os
// usados: 600/700/900). preload:false porque o hero passou a usar General Sans
// no headline; a Fraunces normal só aparece ABAIXO da dobra (Serviços/CTA),
// então pré-carregá-la roubava banda do LCP (a General Sans do hero).
export const fontDisplay = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "900"],
  preload: false,
});

// Acento serif ITÁLICO (só o destaque do hero, ex.: "experiência digital").
// Self-host de um SUBSET de ~5KB: Fraunces Italic instanciada em wght 600 +
// só os glifos de "experiência digital"/"digital experience" (gerado via
// subset-font, ver scripts). Acima da dobra e parte do LCP do hero, então
// preload (default) com payload mínimo.
export const fontDisplayItalic = localFont({
  src: "../../public/fonts/FrauncesItalic-accent.woff2",
  variable: "--font-heading-italic",
  display: "swap",
  weight: "600",
  style: "italic",
});

// Neutra - grotesca de texto (General Sans variável, 200–700).
export const fontSans = localFont({
  src: "../../public/fonts/GeneralSans-Variable.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "200 700",
});

// Mono - labels, índices e metadados (Geist Mono variável). preload:false pra
// não competir com o display (LCP do hero) pela banda no mobile; é texto
// pequeno e tolera o swap.
export const fontMono = localFont({
  src: "../../public/fonts/GeistMono-Variable.woff2",
  variable: "--font-mono",
  display: "swap",
  weight: "100 900",
  preload: false,
});
