// Composita o hero REAL do Now Marketing (screenshot do Allan com o "now" 3D
// formado, tirado em máquina com GPU) sobre o topo do print full-page do
// portfólio — o headless renderiza o site com WebGL por software e o próprio
// site desliga o "now" 3D nesse caso, então o topo sai vazio.
//
// Estratégia: recorta a região central do screenshot (letras + teia de fundo,
// SEM a UI de texto que a captura headless já tem certa), escala pra largura
// 1440 e desenha com blend "lighten" — os dois fundos são quase pretos, então
// não há emenda visível e a UI original (header, stats, CTA) é preservada.
//
// Uso: node scripts/composite-now-hero.mjs
//   (rodar DEPOIS de `pnpm capture:portfolio`, que sobrescreve os JPGs)
// Requer: scripts/assets/now-hero-real.png (1919x943, com scrollbar à direita)

import { chromium } from "playwright-core";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "images", "portfolio");
const HERO_SRC = join(__dirname, "assets", "now-hero-real.png");

const WIDTH = 1440;
const THUMB_H = 900;

// Região do screenshot (coords da imagem 1919x943) que contém o "now" 3D e a
// teia, evitando header (topo), stats (canto inferior esq.), headline/CTA
// (canto inferior dir.) e a scrollbar (x>1902).
const REGION = { x: 240, y: 96, w: 1400, h: 640 };
// Escala = 1440 / (1919 - 17 de scrollbar)
const SCALE = WIDTH / 1902;
// Offset vertical pra centralizar as letras na faixa de 900px do print
// (letras centradas em ~y465 no shot → alvo ~y444 na faixa).
const Y_OFFSET = 92;

const heroB64 = (await readFile(HERO_SRC)).toString("base64");
const fullB64 = (await readFile(join(OUT_DIR, "now-marketing-full.jpg"))).toString("base64");

const browser = await chromium.launch(
  process.env.PW_EXECUTABLE
    ? { executablePath: process.env.PW_EXECUTABLE }
    : { channel: "chrome" },
);
const page = await (await browser.newContext()).newPage();

const { full, thumb } = await page.evaluate(
  async ({ heroB64, fullB64, REGION, SCALE, Y_OFFSET, WIDTH, THUMB_H }) => {
    const load = (src) =>
      new Promise((res, rej) => {
        const img = new Image();
        img.onload = () => res(img);
        img.onerror = rej;
        img.src = src;
      });
    const hero = await load("data:image/png;base64," + heroB64);
    const fullImg = await load("data:image/jpeg;base64," + fullB64);

    const canvas = document.createElement("canvas");
    canvas.width = fullImg.width;
    canvas.height = fullImg.height;
    const c = canvas.getContext("2d");
    c.drawImage(fullImg, 0, 0);

    c.globalCompositeOperation = "lighten";
    c.drawImage(
      hero,
      REGION.x, REGION.y, REGION.w, REGION.h,
      REGION.x * SCALE, REGION.y * SCALE + Y_OFFSET,
      REGION.w * SCALE, REGION.h * SCALE,
    );
    c.globalCompositeOperation = "source-over";

    const thumbCanvas = document.createElement("canvas");
    thumbCanvas.width = WIDTH;
    thumbCanvas.height = THUMB_H;
    thumbCanvas.getContext("2d").drawImage(canvas, 0, 0);

    return {
      full: canvas.toDataURL("image/jpeg", 0.85).split(",")[1],
      thumb: thumbCanvas.toDataURL("image/jpeg", 0.82).split(",")[1],
    };
  },
  { heroB64, fullB64, REGION, SCALE, Y_OFFSET, WIDTH, THUMB_H },
);

await writeFile(join(OUT_DIR, "now-marketing-full.jpg"), Buffer.from(full, "base64"));
await writeFile(join(OUT_DIR, "now-marketing.jpg"), Buffer.from(thumb, "base64"));
await browser.close();
console.log("ok: hero real compositado em now-marketing{,-full}.jpg");
