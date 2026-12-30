import { chromium } from "@playwright/test";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const xPosts = [
  { slug: "pi-antigravity-opencode-telegram", statusId: "2117587797787754926" },
  { slug: "openbot-setup-guide", statusId: "2121216280258601287" },
  { slug: "reason-machines-3d-rpg", statusId: "2118728600178266289" },
  { slug: "claude-chatgpt-workflow", statusId: "2119777558128423107" },
  { slug: "hermes-agents-openbot-mobile", statusId: "2121567046173347958" },
  { slug: "reason-machines-fps", statusId: "2121691649784864934" },
  { slug: "league-of-sorcerers", statusId: "2122357385058566569" },
  { slug: "kaigen-3d-minerva-empire", statusId: "2124436913612304444" },
  { slug: "minerva-empire-build-log", statusId: "2125748917824594006" },
  { slug: "chog-royale", statusId: "2118324072752848964" },
  { slug: "openbot-spec-commercial", statusId: "2135138648307998959" },
  { slug: "openbot-commercial-bts", statusId: "2135397450336600083" },
  { slug: "reasonbot-spec-ad", statusId: "2134958232338903370" },
  { slug: "openbot-character-studies", statusId: "2135014807371931833" },
  { slug: "starglade", statusId: "2133279901847351666" },
  { slug: "beancat-ai-review", statusId: "2135150698363015186" },
];

const pageSources = [
  { slug: "league-of-sorcerers", url: "https://geniusendy.itch.io/league-of-sorcerers" },
  { slug: "minerva-empire", url: "https://opengame.io/@geniusendy/minerva-empire" },
];

const userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";
const outputDir = path.resolve("src/assets/contributions");
const previewDir = path.join(outputDir, "previews");
await mkdir(previewDir, { recursive: true });

const capture = async (slug, url, browser) => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
  await page.evaluate(async () => {
    await document.fonts?.ready;
    const maxScroll = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    for (let y = 0; y < maxScroll; y += 700) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);

  const viewportPng = await page.screenshot({ animations: "disabled" });
  await sharp(viewportPng).webp({ quality: 84, effort: 4 }).toFile(path.join(outputDir, `${slug}-card.webp`));

  const fullPng = await page.screenshot({ fullPage: true, animations: "disabled" });
  const fullPagePath = path.join(previewDir, `${slug}-full-page.webp`);
  await sharp(fullPng).webp({ quality: 82, effort: 4 }).toFile(fullPagePath);

  const cardMetadata = await sharp(path.join(outputDir, `${slug}-card.webp`)).metadata();
  const fullMetadata = await sharp(fullPagePath).metadata();
  console.log(`${slug}: card ${cardMetadata.width}x${cardMetadata.height}, full ${fullMetadata.width}x${fullMetadata.height}`);
  await page.close();
};

const fetchPostMedia = async (statusId) => {
  const response = await fetch(`https://api.fxtwitter.com/geniusendy/status/${statusId}`, {
    headers: { "user-agent": userAgent, accept: "application/json" },
    redirect: "follow",
  });
  if (!response.ok) throw new Error(`post ${statusId} returned ${response.status}`);
  const payload = await response.json();
  const media = payload.tweet?.media?.all ?? [];
  if (media.length === 0) throw new Error(`post ${statusId} has no media`);
  return media;
};

const fetchMediaBuffer = async (url) => {
  const response = await fetch(url, { headers: { "user-agent": userAgent } });
  if (!response.ok) throw new Error(`media ${url} returned ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
};

const composePhotoStrip = async (photos) => {
  const width = 1600;
  const heights = 900;
  const baseTile = Math.floor(width / photos.length);
  const widths = photos.map((_, index) => (index === photos.length - 1 ? width - baseTile * (photos.length - 1) : baseTile));
  const tiles = [];
  let left = 0;
  for (let index = 0; index < photos.length; index += 1) {
    const buffer = await fetchMediaBuffer(photos[index].url);
    tiles.push({
      input: await sharp(buffer).resize({ width: widths[index], height: heights, fit: "cover", position: "centre" }).png().toBuffer(),
      left,
      top: 0,
    });
    left += widths[index];
  }
  return sharp({ create: { width, height: heights, channels: 3, background: "#b3a898" } }).composite(tiles).png().toBuffer();
};

const downloadPostMedia = async (slug, statusId) => {
  const media = await fetchPostMedia(statusId);
  const outputPath = path.join(outputDir, `${slug}-card.webp`);
  const isPhotoStrip = media.length > 1 && media.every((item) => item.type === "photo");
  const buffer = isPhotoStrip
    ? await composePhotoStrip(media)
    : await fetchMediaBuffer(media[0].thumbnail_url ?? media[0].url);
  await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 84, effort: 4 }).toFile(outputPath);
  const metadata = await sharp(outputPath).metadata();
  console.log(`${slug}: ${isPhotoStrip ? "photo strip" : "post media"} ${metadata.width}x${metadata.height}`);
};

for (const post of xPosts) await downloadPostMedia(post.slug, post.statusId);

const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {},
);
try {
  for (const source of pageSources) await capture(source.slug, source.url, browser);
} finally {
  await browser.close();
}
