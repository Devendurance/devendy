import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sourceRoot = path.join(root, "src");
const files = [];
const violations = [];
const walk = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx|css|html)$/.test(entry.name) && !/\.(test|spec)\.[^.]+$/.test(entry.name)) files.push(full);
  }
};
walk(sourceRoot);
files.push(path.join(root, "index.html"));
const projectSourcePath = path.join(sourceRoot, "content", "projects.ts");
const projectSource = fs.existsSync(projectSourcePath) ? fs.readFileSync(projectSourcePath, "utf8") : "";
const featuredProjectAssets = [
  "projects/nostos-home.png",
  "contributions/league-of-sorcerers-card.webp",
  "projects/signal-city-home.png",
  "contributions/chog-royale-card.webp",
  "contributions/minerva-empire-card.webp",
];
const archiveProjectAssets = [
  "projects/omnis-router-home.png",
  "projects/providus-home.png",
  "projects/metron-home.png",
  "projects/fullroar-home.png",
  "projects/vindex-home.png",
  "projects/sigillum-home.png",
  "projects/januslabs-home.png",
  "projects/vawch-home.png",
  "projects/solyn-home.png",
  "projects/pluvio-home.png",
  "projects/terravein-home.png",
  "projects/steady-home.png",
  "projects/anghkooey-home.png",
  "projects/reflex-home.png",
];
const fullPageProjectAssets = [
  "projects/previews/nostos-full-page.webp",
  "projects/previews/omnis-router-full-page.webp",
  "projects/previews/signal-city-full-page.webp",
  "projects/previews/providus-full-page.webp",
  "projects/previews/metron-full-page.webp",
  "projects/previews/vindex-full-page.webp",
  "projects/previews/sigillum-full-page.webp",
  "projects/previews/januslabs-full-page.webp",
  "projects/previews/vawch-full-page.webp",
  "projects/previews/solyn-full-page.webp",
  "projects/previews/pluvio-full-page.webp",
  "projects/previews/terravein-full-page.webp",
  "projects/previews/steady-full-page.webp",
  "projects/previews/anghkooey-full-page.webp",
  "projects/previews/reflex-full-page.webp",
  "contributions/previews/league-of-sorcerers-full-page.webp",
  "contributions/previews/minerva-empire-full-page.webp",
];
for (const asset of featuredProjectAssets) {
  if (!fs.existsSync(path.join(sourceRoot, "assets", asset))) violations.push(`missing featured project asset: ${asset}`);
}
for (const asset of archiveProjectAssets) {
  if (!fs.existsSync(path.join(sourceRoot, "assets", asset))) violations.push(`missing archive project asset: ${asset}`);
}
for (const asset of fullPageProjectAssets) {
  if (!fs.existsSync(path.join(sourceRoot, "assets", asset))) violations.push(`missing full-page project asset: ${asset}`);
}
for (const match of projectSource.matchAll(/from\s+\"@\/assets\/projects\/([^\"]+)\"/g)) {
  const asset = match[1];
  if (!fs.existsSync(path.join(sourceRoot, "assets", "projects", asset))) violations.push(`missing project visual asset: ${asset}`);
}
for (const match of projectSource.matchAll(/from\s+\"@\/assets\/contributions\/([^\"]+)\"/g)) {
  const asset = match[1];
  if (!fs.existsSync(path.join(sourceRoot, "assets", "contributions", asset))) violations.push(`missing project contribution asset: ${asset}`);
}
for (const url of [
  "https://www.usenostos.xyz/",
  "https://geniusendy.itch.io/league-of-sorcerers",
  "https://cmcsignalcity.vercel.app/",
  "https://chogroyale.vercel.app/",
  "https://opengame.io/@geniusendy/minerva-empire",
]) {
  if (!projectSource.includes(url)) violations.push(`missing verified featured project URL: ${url}`);
}
for (const url of [
  "https://useomnis.vercel.app/",
  "https://useprovidus.vercel.app/",
  "https://usemetron.vercel.app/",
  "https://usevindex.vercel.app/",
  "https://usesigillum.vercel.app/",
]) {
  if (!projectSource.includes(url)) violations.push(`missing verified archive project URL: ${url}`);
}
const awardProofUrls = [
  "https://x.com/geniusendy/status/2067828697135009982?s=20",
  "https://x.com/geniusendy/status/2079227318409601227?s=20",
];
for (const url of awardProofUrls) {
  if (!projectSource.includes(url)) violations.push(`missing verified hackathon proof URL: ${url}`);
}
const awardRecords = [...projectSource.matchAll(/\{\s*kind:\s*"hackathon-winner",\s*label:\s*"([^"]*)",\s*proofUrl:\s*"([^"]*)",\s*verification:\s*"([^"]+)"\s*\}/g)];
if (awardRecords.length !== awardProofUrls.length) violations.push(`expected ${awardProofUrls.length} hackathon winner award records`);
for (const [, label, proofUrl, verification] of awardRecords) {
  if (!label.trim()) violations.push("hackathon winner awards must have a label");
  if (!/^https:\/\//i.test(proofUrl)) violations.push(`hackathon winner proof links must use https: (${proofUrl || "missing proof URL"})`);
  if (verification !== "verified") violations.push(`hackathon winner proof links must be verified (${proofUrl || "missing proof URL"})`);
}
if ((projectSource.match(/imageAlt:\s*\"/g) ?? []).length !== 5) violations.push("featured project screenshots must have five alt text records");
if ((projectSource.match(/imageAlt:\s*\"\"/g) ?? []).length > 0) violations.push("featured project screenshots must have non-empty alt text");
if ((projectSource.match(/archiveAlt:\s*\"/g) ?? []).length !== 14) violations.push("archive project screenshots must have fourteen alt text records");
if ((projectSource.match(/archiveAlt:\s*\"\"/g) ?? []).length > 0) violations.push("archive project screenshots must have non-empty alt text");
if (!/verification:\s*"verified"/.test(projectSource)) violations.push("project visuals must carry verified status");
if (!projectSource.includes('kind: "live", verification: "verified"')) violations.push("featured live links must carry verified status");
if (projectSource.match(/kind:\s*\"live\",\s*verification:\s*\"(?!verified)/g)) violations.push("featured live links cannot be unverified");
if (/archiveVisuals\s*:/.test(projectSource) && !/archiveVisuals\s*:[\s\S]*?verification:\s*\"verified\"/.test(projectSource)) violations.push("archive project visuals must carry verified status");
if (/archiveVisuals\s*:[\s\S]*?alt:\s*\"\"/.test(projectSource)) violations.push("archive project visuals must have non-empty alt text");
if ((projectSource.match(/fullPage:\s*\{\s*image:/g) ?? []).length !== 17) violations.push("seventeen linked projects must have one full-page preview asset");
if (/fullPage:\s*\{[\s\S]*?alt:\s*\"\"/.test(projectSource)) violations.push("full-page project visuals must have non-empty alt text");
if (/fullPage:\s*\{[\s\S]*?(?:width|height):\s*(?:0|-\d)/.test(projectSource)) violations.push("full-page project visuals must have positive dimensions");
if (!/fullPage:[\s\S]*?verification:\s*\"verified\"/.test(projectSource)) violations.push("full-page project visuals must carry verified status");
for (const match of projectSource.matchAll(/\{[^{}]*kind:\s*\"live\"[^{}]*\}/g)) {
  const record = match[0];
  if (record.includes("href: seed.liveUrl")) continue;
  const href = record.match(/href:\s*\"([^\"]+)\"/)?.[1];
  const verification = record.match(/verification:\s*\"([^\"]+)\"/)?.[1];
  if (!href || !/^https:\/\//i.test(href)) violations.push(`live project links must use https: (${href ?? "missing href"})`);
  if (verification !== "verified") violations.push(`live project links must be verified (${href ?? "missing href"})`);
}
const contributionSourcePath = path.join(sourceRoot, "content", "contributions.ts");
const contributionSource = fs.existsSync(contributionSourcePath) ? fs.readFileSync(contributionSourcePath, "utf8") : "";
for (const match of contributionSource.matchAll(/from\s+"@\/assets\/contributions\/([^"]+)"/g)) {
  const asset = match[1];
  if (!fs.existsSync(path.join(sourceRoot, "assets", "contributions", asset))) violations.push(`missing contribution visual asset: ${asset}`);
}
const contributionUrls = [
  "https://x.com/geniusendy/status/2117587797787754926",
  "https://x.com/geniusendy/status/2121216280258601287",
  "https://x.com/geniusendy/status/2118728600178266289",
  "https://x.com/geniusendy/status/2119777558128423107",
  "https://x.com/geniusendy/status/2121567046173347958",
  "https://x.com/geniusendy/status/2121691649784864934",
  "https://x.com/geniusendy/status/2122357385058566569",
  "https://x.com/geniusendy/status/2124436913612304444",
  "https://x.com/geniusendy/status/2125748917824594006",
  "https://x.com/geniusendy/status/2118324072752848964",
  "https://geniusendy.itch.io/league-of-sorcerers",
  "https://opengame.io/@geniusendy/minerva-empire",
  "https://github.com/benedict2310/TelePi/releases/tag/v0.5.0",
  "https://github.com/benedict2310/TelePi/pull/34",
  "https://x.com/geniusendy/status/2135138648307998959",
  "https://x.com/geniusendy/status/2135397450336600083",
  "https://x.com/geniusendy/status/2134958232338903370",
  "https://x.com/geniusendy/status/2135014807371931833",
  "https://x.com/geniusendy/status/2133279901847351666",
  "https://x.com/geniusendy/status/2135150698363015186",
];
for (const url of contributionUrls) {
  if (!contributionSource.includes(url)) violations.push(`missing contribution source link: ${url}`);
}
if (!contributionSource.includes('src: "https://itch.io/embed/5377113"')) violations.push("missing verified itch embed widget");
if (contributionSource.match(/href:\s*"(?!https:\/\/)/)) violations.push("contribution links must use https:");
if (/alt:\s*""/.test(contributionSource)) violations.push("contribution visuals must have non-empty alt text");
if (!/visual:\s*\{[\s\S]*?verification:\s*"verified"/.test(contributionSource)) violations.push("contribution visuals must carry verified status");
if (/fullPage:\s*\{[\s\S]*?(?:width|height):\s*(?:0|-\d)/.test(contributionSource)) violations.push("contribution full-page visuals must have positive dimensions");
const contributionSlugs = [...contributionSource.matchAll(/^\s{4}slug:\s*"([^"]+)"/gm)].map((match) => match[1]);
if (new Set(contributionSlugs).size !== contributionSlugs.length) violations.push("contribution slugs must be unique");

const publicRoot = path.join(root, "public");
if (fs.existsSync(publicRoot)) {
  for (const entry of fs.readdirSync(publicRoot, { withFileTypes: true })) {
    if (entry.isFile() && /\.(svg|html|txt|xml)$/.test(entry.name)) files.push(path.join(publicRoot, entry.name));
  }
}
const faviconAssets = ["favicon.ico", "favicon-16.png", "favicon-32.png", "favicon-192.png", "favicon-512.png", "apple-touch-icon.png", "site.webmanifest"];
for (const asset of faviconAssets) {
  if (!fs.existsSync(path.join(publicRoot, asset))) violations.push(`missing favicon asset: ${asset}`);
}
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const href of ["/favicon.ico", "/favicon-16.png", "/favicon-32.png", "/favicon-192.png", "/apple-touch-icon.png", "/site.webmanifest"]) {
  if (!indexHtml.includes(`href="${href}"`)) violations.push(`index.html is missing icon link: ${href}`);
}
if (!indexHtml.includes('content="@geniusendy"')) violations.push("index.html twitter:site must be @geniusendy");
const siteSource = fs.readFileSync(path.join(sourceRoot, "content", "site.ts"), "utf8");
if (!siteSource.includes('x: "https://x.com/geniusendy"')) violations.push("the public X profile link must be https://x.com/geniusendy");
const manifestPath = path.join(publicRoot, "site.webmanifest");
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  for (const icon of manifest.icons ?? []) {
    if (!fs.existsSync(path.join(publicRoot, String(icon.src).replace(/^\//, "")))) violations.push(`manifest references missing icon: ${icon.src}`);
  }
}
const forbidden = [/Pre-Growth Strategist/i, /before you spend/i, /high-performing/i, /converting readers/i, /viral threads?/i, /substack/i, /lovable/i];
const emDash = /—|&mdash;|&#8212;|&#x2014;|\\u2014/;
const unresolved = /\{\{|\}\}|\b(?:TODO|TBD|FIXME)\b/;
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  // The verified Substack profile URL in structured data is a fact, not the retired newsletter-growth copy this list blocks.
  const scanText = text.replaceAll("https://substack.com/@geniusendy", "");
  for (const pattern of forbidden) if (pattern.test(scanText)) violations.push(`${path.relative(root, file)} matches ${pattern}`);
  if (emDash.test(scanText)) violations.push(`${path.relative(root, file)} contains an em dash`);
  if (file.includes(`${path.sep}content${path.sep}`) && unresolved.test(text)) violations.push(`${path.relative(root, file)} contains unresolved content tokens`);
}
if (process.env.NODE_ENV === "production" && !process.env.VITE_SITE_URL) violations.push("VITE_SITE_URL is required for production metadata");
if (violations.length) { console.error(violations.join("\n")); process.exit(1); }
console.log(`Content validation passed for ${files.length} runtime files.`);
