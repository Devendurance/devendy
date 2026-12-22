import { chromium } from "@playwright/test";
import sharp from "sharp";
import path from "node:path";

const targets = [
  {
    name: "telepi-v050-release",
    url: "https://github.com/benedict2310/TelePi/releases/tag/v0.5.0",
    outDir: "src/assets/contributions",
    previewDir: "src/assets/contributions/previews",
  },
  {
    name: "telepi-pr-34",
    url: "https://github.com/benedict2310/TelePi/pull/34",
    outDir: "/home/endy/.hermes/cache/scratch",
    previewDir: "/home/endy/.hermes/cache/scratch",
  },
];

const executablePath = process.env.CHROME_PATH || "/home/endy/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const browser = await chromium.launch({ executablePath, args: ["--no-sandbox"] });
try {
  for (const t of targets) {
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => {
      document.documentElement.dataset.capture = "true";
    });
    await page.goto(t.url, { waitUntil: "domcontentloaded", timeout: 60_000 });
    await page.waitForTimeout(2500);
    await page.evaluate(async () => {
      await document.fonts?.ready;
      const maxScroll = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      for (let y = 0; y < maxScroll; y += 700) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
    const viewportPng = await page.screenshot({ fullPage: false, animations: "disabled" });
    const cardPath = path.join(t.outDir, `${t.name}-card.webp`);
    await sharp(viewportPng).webp({ quality: 82, effort: 4 }).toFile(cardPath);
    const cardMeta = await sharp(cardPath).metadata();

    const fullPng = await page.screenshot({ fullPage: true, animations: "disabled" });
    const fullPath = path.join(t.previewDir, `${t.name}-full-page.webp`);
    await sharp(fullPng).webp({ quality: 82, effort: 4 }).toFile(fullPath);
    const fullMeta = await sharp(fullPath).metadata();

    console.log(`${t.name}: card ${cardMeta.width}x${cardMeta.height}, full ${fullMeta.width}x${fullMeta.height}`);
    await page.close();
  }
} finally {
  await browser.close();
}
