import { chromium } from "@playwright/test";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const projects = [
  { slug: "nostos", url: "https://www.usenostos.xyz/" },
  { slug: "omnis-router", url: "https://useomnis.vercel.app/" },
  { slug: "signal-city", url: "https://cmcsignalcity.vercel.app/" },
  { slug: "providus", url: "https://useprovidus.vercel.app/" },
  { slug: "metron", url: "https://usemetron.vercel.app/" },
  { slug: "januslabs", url: "https://januslabs.vercel.app/" },
  { slug: "vawch", url: "https://tryvawch.vercel.app/" },
  { slug: "solyn", url: "https://trysolyn.vercel.app/" },
  { slug: "pluvio", url: "https://usepluvio.vercel.app/" },
  { slug: "terravein", url: "https://devendurance.github.io/terra-vein/" },
  { slug: "steady", url: "https://devendurance.github.io/steady/" },
  { slug: "anghkooey", url: "https://anghkooey.vercel.app/" },
  { slug: "reflex", url: "https://tryreflex.vercel.app/" },
  { slug: "vindex", url: "https://usevindex.vercel.app/" },
  { slug: "sigillum", url: "https://usesigillum.vercel.app/" },
];

const outputDir = path.resolve("src/assets/projects/previews");
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch();
try {
  for (const project of projects) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    await page.emulateMedia({ reducedMotion: "reduce" });

    await page.addInitScript(() => {
      document.documentElement.dataset.capture = "true";
    });
    await page.goto(project.url, { waitUntil: "networkidle", timeout: 45_000 });
    await page.evaluate(async () => {
      await document.fonts?.ready;
      const maxScroll = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      for (let y = 0; y < maxScroll; y += 700) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);
    const png = await page.screenshot({ fullPage: true, animations: "disabled" });
    const outputPath = path.join(outputDir, `${project.slug}-full-page.webp`);
    await sharp(png).webp({ quality: 82, effort: 4 }).toFile(outputPath);
    const metadata = await sharp(outputPath).metadata();
    console.log(`${project.slug}: ${metadata.width}x${metadata.height} -> ${outputPath}`);
    await page.close();
  }
} finally {
  await browser.close();
}
