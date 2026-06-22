// Captura do RITMO da home: grava um scroll-through do topo ate passar a secao
// de Servicos (hero -> respiro -> servicos) em video webm + um screenshot full.
//
// NOTA HONESTA: o site desliga os canvases WebGL (agua do hero E campo dos
// servicos) sob automacao (`useIsLighthouse` ve `navigator.webdriver`). Entao
// esta captura mostra o ESPACAMENTO/RITMO e os fallbacks estaticos, NAO as
// animacoes vivas. A prova do shader + agua rodando e o dev server com GPU real.
//
// Uso:
//   BASE_URL=http://localhost:3001 node scripts/capture-home.mjs pt
//   PW_EXECUTABLE=/usr/bin/google-chrome-stable node scripts/capture-home.mjs en

import { chromium } from "playwright-core";
import { mkdir, rename } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "captures");
const BASE = process.env.BASE_URL || "http://localhost:3001";
const locale = process.argv[2] || "pt";
const SIZE = { width: 1440, height: 900 };

const launchOpts = {
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
  ...(process.env.PW_EXECUTABLE
    ? { executablePath: process.env.PW_EXECUTABLE }
    : { channel: "chrome" }),
};

async function run() {
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch(launchOpts);
  const context = await browser.newContext({
    viewport: SIZE,
    deviceScaleFactor: 1,
    recordVideo: { dir: OUT_DIR, size: SIZE },
  });
  const page = await context.newPage();

  const url = `${BASE}/${locale}`;
  console.log("abrindo", url);
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(800);

  // limite do scroll: fim da secao de Servicos (+ uma folga)
  const target = await page.evaluate(() => {
    const sections = Array.from(document.querySelectorAll("section"));
    const svc = sections.find((s) =>
      /Nossos Servi|Our Services|Web Design Premium/i.test(s.textContent || ""),
    );
    if (!svc) return document.body.scrollHeight;
    const r = svc.getBoundingClientRect();
    return r.bottom + window.scrollY + window.innerHeight * 0.3;
  });

  // scroll suave em passos pequenos (video assistivel)
  await page.evaluate(async (maxY) => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const vh = window.innerHeight;
    const end = Math.min(maxY, document.body.scrollHeight - vh);
    const steps = 90;
    await sleep(600);
    for (let i = 0; i <= steps; i++) {
      window.scrollTo(0, (end * i) / steps);
      await sleep(45);
    }
    await sleep(700);
  }, target);

  const shot = join(OUT_DIR, `home-${locale}-full.png`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: shot, fullPage: true });
  console.log("screenshot:", shot);

  const videoPath = await page.video()?.path();
  await context.close();
  await browser.close();

  if (videoPath) {
    const finalVideo = join(OUT_DIR, `home-${locale}-rhythm.webm`);
    await rename(videoPath, finalVideo);
    console.log("video:", finalVideo);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
