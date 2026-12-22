import { mkdir, readFile, writeFile } from "node:fs/promises";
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

const routeList = routes();
let written = 0;

for (const route of routeList) {
  const markup = render(route);
  const head = seoHead(route);
  const page = template
    .replace(seoBlock, () => `<!-- seo:start -->\n    ${head}\n    <!-- seo:end -->`)
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
  const outPath = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.replace(/^\//, ""), "index.html");
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, page, "utf8");
  written += 1;
}

await writeFile(path.join(dist, "sitemap.xml"), sitemapXml(), "utf8");
await writeFile(path.join(dist, "llms.txt"), llmsTxt(), "utf8");
console.log(`Prerendered ${written} routes plus sitemap.xml and llms.txt`);
