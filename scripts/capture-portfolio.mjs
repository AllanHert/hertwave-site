// Captura screenshots full-page (página inteira, alta) dos sites do portfólio
// pra alimentar a prévia "scroll-reveal" da home. Gera dois arquivos por alvo:
//   - <slug>-full.jpg  (1440 x altura-total)  -> usado na prévia que rola
//   - <slug>.jpg        (1440 x 900, topo)     -> thumbnail / fallback
//
// Robustez contra sites com reveal on-scroll:
//   1. emula prefers-reduced-motion: reduce (força estados finais);
//   2. faz um passe rolando a página em passos com waits curtos (dispara os
//      IntersectionObserver);
//   3. captura VIEWPORT A VIEWPORT e costura num canvas (cada faixa é tirada
//      enquanto está visível, então sites que re-escondem seções ao voltar
//      pro topo não estragam o resultado). Fixed/sticky são neutralizados pra
//      a nav não repetir em cada faixa.
//
// Uso:
//   pnpm capture:portfolio                 (usa o Google Chrome do sistema)
//   PW_EXECUTABLE=/caminho/chrome pnpm capture:portfolio
//
// Requer: devDependency `playwright-core`. Edite TARGETS (espelha
// src/content/portfolio-home.ts). Sites fora do ar são pulados.

import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "images", "portfolio");

const TARGETS = [
  { slug: "now-marketing", url: "https://nowmarketing.com.br" },
  { slug: "now-imoveis", url: "https://nowimoveis.com" },
];

const WIDTH = 1440;
const VH = 900;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Flags pra habilitar WebGL no headless (SwiftShader via ANGLE) e renderizar as
// seções 3D dos sites capturados. NOTA: o "now" 3D do hero do Now Marketing é
// desligado pelo próprio site quando o GL é por software, então só aparece com
// GPU real (composição do screenshot do Allan entra por cima, ver README).
const GL_ARGS = [
  "--use-gl=angle",
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--ignore-gpu-blocklist",
];

const launchOpts = {
  args: GL_ARGS,
  ...(process.env.PW_EXECUTABLE
    ? { executablePath: process.env.PW_EXECUTABLE }
    : { channel: "chrome" }),
};

// Passe de scroll devagar pra disparar reveals on-scroll.
async function primeReveals(page) {
  await page.evaluate(async () => {
    const s = (ms) => new Promise((r) => setTimeout(r, ms));
    const step = Math.floor(window.innerHeight * 0.45);
    for (let pass = 0; pass < 2; pass++) {
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await s(420);
      }
      await s(350);
    }
  });
}

// Captura faixa a faixa (cada uma visível no momento) e costura num canvas.
async function captureStitched(page) {
  // neutraliza fixed/sticky pra não repetir nav/cookie/chat em cada faixa
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("body *")) {
      const p = getComputedStyle(el).position;
      if (p === "fixed" || p === "sticky") {
        el.style.setProperty("position", "absolute", "important");
      }
    }
  });

  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  const bands = [];
  for (let y = 0; y < totalHeight; y += VH) {
    const h = Math.min(VH, totalHeight - y);
    const scrollY = Math.min(y, Math.max(0, totalHeight - VH));
    const clipY = y - scrollY;
    await page.evaluate((yy) => window.scrollTo(0, yy), scrollY);
    await sleep(380);
    const buf = await page.screenshot({
      clip: { x: 0, y: clipY, width: WIDTH, height: h },
      type: "png",
    });
    bands.push({ y, data: "data:image/png;base64," + buf.toString("base64") });
  }

  const dataUrl = await page.evaluate(
    async ({ bands, width, totalHeight }) => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = totalHeight;
      const c = canvas.getContext("2d");
      for (const b of bands) {
        const img = new Image();
        await new Promise((res, rej) => {
          img.onload = res;
          img.onerror = rej;
          img.src = b.data;
        });
        c.drawImage(img, 0, b.y);
      }
      return canvas.toDataURL("image/jpeg", 0.85);
    },
    { bands, width: WIDTH, totalHeight },
  );
  return Buffer.from(dataUrl.split(",")[1], "base64");
}

await mkdir(OUT_DIR, { recursive: true });
const browser = await chromium.launch(launchOpts);

for (const { slug, url } of TARGETS) {
  const ctx = await browser.newContext({
    viewport: { width: WIDTH, height: VH },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: "load", timeout: 45000 });
    // espera a animação de INTRO do site terminar antes de fotografar (senão o
    // topo/hero sai preto/vazio no meio da animação).
    await page.waitForTimeout(5500);
    await primeReveals(page);

    // thumbnail (topo) antes de neutralizar fixed/sticky
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(500);
    await page.screenshot({
      path: join(OUT_DIR, `${slug}.jpg`),
      type: "jpeg",
      quality: 82,
    });

    const full = await captureStitched(page);
    await (await import("node:fs/promises")).writeFile(
      join(OUT_DIR, `${slug}-full.jpg`),
      full,
    );
    console.log("ok", slug);
  } catch (err) {
    console.warn("pulado (offline?)", slug, "-", err.message);
  } finally {
    await ctx.close();
  }
}

await browser.close();
