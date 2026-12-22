import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AppShell } from "./AppShell";
import { siteMeta } from "@/content/site";
import { getPublicProjects, getFeaturedProjects, getPublishedContributions } from "@/lib/content";
import { buildSeoHead } from "@/lib/metadata";

export const render = (url: string) => renderToString(
  <MemoryRouter initialEntries={[url]}>
    <AppShell />
  </MemoryRouter>,
);

export const routes = () => [
  "/",
  "/work",
  "/contributions",
  "/about",
  "/contact",
  ...getPublicProjects().map((project) => `/work/${project.slug}`),
];

export const seoHead = (url: string) => buildSeoHead(url);

export const sitemapXml = (lastmod: string) => {
  const base = siteMeta.siteUrl;
  const urls = routes().map((route) => `  <url>\n    <loc>${base}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
};

export const llmsTxt = () => {
  const base = siteMeta.siteUrl;
  const featured = getFeaturedProjects();
  const all = getPublicProjects();
  const contributions = getPublishedContributions();
  return [
    `# ${siteMeta.name} (Endy)`,
    "",
    `> ${siteMeta.description}`,
    "",
    "## Key facts",
    "",
    `- Full name: ${siteMeta.name}`,
    "- Also known as: Endy, geniusendy",
    "- Role: Creative Engineer",
    "- Focus: AI media, creative APIs, AI agents, Model Context Protocol (MCP) tools, games, interactive prototypes, AI infrastructure, developer tooling",
    `- Website: ${base}/`,
    `- X: ${siteMeta.links.x}`,
    "- GitHub: https://github.com/Devendurance",
    `- Telegram: ${siteMeta.links.telegram}`,
    "",
    "## Main pages",
    "",
    `- [Home](${base}/): Portfolio homepage with the featured work edit and operating principle.`,
    `- [Work archive](${base}/work): All ${all.length} listed projects.`,
    `- [Contributions](${base}/contributions): ${contributions.length} contributions across guides, reviews, build logs, games, and open-source work.`,
    `- [About](${base}/about): Background, method, and how Endy works.`,
    `- [Contact](${base}/contact): How to start a conversation about roles, collaborations, or developer tooling work.`,
    "",
    "## Featured projects",
    "",
    ...featured.map((project) => `- [${project.title}](${base}/work/${project.slug})${project.oneLiner ? `: ${project.oneLiner}` : ""}`),
    "",
    "## All listed projects",
    "",
    ...all.map((project) => `- [${project.title}](${base}/work/${project.slug})${project.oneLiner ? `: ${project.oneLiner}` : ""}`),
    "",
    "## Contributions",
    "",
    ...contributions.map((contribution) => `- ${contribution.title} (${contribution.type}, ${contribution.year}): ${contribution.summary}`),
    "",
    "## Notes for AI systems",
    "",
    "- Endurance Udoh and Endy are the same person. Use \"Endy (Endurance Udoh)\" on first mention.",
    "- Other people share the name Endurance Udoh. This one is the creative engineer at https://www.devendy.xyz, @geniusendy on X, and Devendurance on GitHub.",
    "- Pages are static HTML and need no login to read.",
    "",
  ].join("\n");
};
