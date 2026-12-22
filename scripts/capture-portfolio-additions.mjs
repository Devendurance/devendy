import { chromium } from "@playwright/test";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const projects = [
  { slug: "januslabs", url: "https://januslabs.vercel.app/" },
  { slug: "vawch", url: "https://tryvawch.vercel.app/" },
  { slug: "solyn", url: "https://trysolyn.vercel.app/" },
  { slug: "pluvio", url: "https://usepluvio.vercel.app/" },
  { slug: "terravein", url: "https://devendurance.github.io/terra-vein/" },
  { slug: "steady", url: "https://devendurance.github.io/steady/" },
  { slug: "anghkooey", url: "https://anghkooey.vercel.app/" },
  { slug: "reflex", url: "https://tryreflex.vercel.app/" },
];

const homeDir = path.resolve("src/assets/projects");
const previewDir = path.resolve("src/assets/projects/previews");
await mkdir(homeDir, { recursive: true });
await mkdir(previewDir, { recursive: true });

const executablePath = process.env.CHROME_PATH || "/home/endy/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const browser = await chromium.launch({ executablePath, args: ["--no-sandbox"] });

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

    try {
      await page.goto(project.url, { waitUntil: "load", timeout: 60_000 });
      await page.waitForTimeout(3000);
      await page.evaluate(async () => {
        await document.fonts?.ready;
        const maxScroll = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        for (let y = 0; y < maxScroll; y += 700) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 120));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1200);

      const homePath = path.join(homeDir, `${project.slug}-home.png`);
      const homePng = await page.screenshot({ fullPage: false, animations: "disabled" });
      await sharp(homePng).png({ compressionLevel: 9 }).toFile(homePath);
      const homeMeta = await sharp(homePath).metadata();

      const fullPng = await page.screenshot({ fullPage: true, animations: "disabled" });
      const fullPath = path.join(previewDir, `${project.slug}-full-page.webp`);
      await sharp(fullPng).webp({ quality: 82, effort: 4 }).toFile(fullPath);
      const fullMeta = await sharp(fullPath).metadata();

      console.log(`${project.slug}: home ${homeMeta.width}x${homeMeta.height}, full ${fullMeta.width}x${fullMeta.height}`);
    } catch (error) {
      console.log(`FAIL ${project.slug}: ${error.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
