import { mkdir, readFile, writeFile } from "node:fs/promises";
import { execSync } from "node:child_process";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");
const { render, routes, seoHead, sitemapXml, llmsTxt } = await import(pathToFileURL(ssrEntry).href);

const template = await readFile(path.join(dist, "index.html"), "utf8");
const seoBlock = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
if (!seoBlock.test(template)) throw new Error("index.html is missing the seo markers");
if (!template.includes('<div id="root"></div>')) throw new Error("index.html is missing the empty root container");

const buildPage = (route) => template
  .replace(seoBlock, () => `<!-- seo:start -->\n    ${seoHead(route)}\n    <!-- seo:end -->`)
  .replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`);

const routeList = routes();
let written = 0;

for (const route of routeList) {
  const outPath = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.replace(/^\//, ""), "index.html");
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, buildPage(route), "utf8");
  written += 1;
}

await writeFile(path.join(dist, "404.html"), buildPage("/404"), "utf8");

let lastmod = new Date().toISOString().slice(0, 10);
try {
  lastmod = execSync("git log -1 --format=%cs", { cwd: root, encoding: "utf8" }).trim() || lastmod;
} catch {
  // git history is unavailable in some build environments; fall back to the build date
}

await writeFile(path.join(dist, "sitemap.xml"), sitemapXml(lastmod), "utf8");
await writeFile(path.join(dist, "llms.txt"), llmsTxt(), "utf8");
console.log(`Prerendered ${written} routes, 404.html, sitemap.xml (lastmod ${lastmod}) and llms.txt`);
