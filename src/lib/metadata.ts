import { siteMeta } from "@/content/site";
import { getProjectBySlug, getPublicProjects, getPublishedContributions } from "@/lib/content";

const baseUrl = siteMeta.siteUrl.replace(/\/$/, "");
const personId = `${baseUrl}/#person`;
const websiteId = `${baseUrl}/#website`;

const routeTitles: Record<string, string> = {
  "/": siteMeta.title,
  "/work": "Work archive | Endurance Udoh (Endy)",
  "/contributions": "Contributions | Endurance Udoh (Endy)",
  "/about": "About Endurance Udoh (Endy) | Creative Engineer",
  "/contact": "Contact Endy (Endurance Udoh) | Creative Engineer",
};

const routeDescriptions: Record<string, string> = {
  "/work": "The full work archive of Endurance Udoh (Endy): listed projects across AI agents, creative APIs, payment flows, market interfaces, games, and interactive prototypes.",
  "/contributions": "Guides, reviews, build logs, AI generations, games, and open-source contributions by Endy (Endurance Udoh) that show what happened when a tool met a real task.",
  "/about": "About Endurance Udoh (Endy): a creative engineer working with emerging AI and creative APIs across image, video, audio, agent, and MCP tools.",
  "/contact": "Send Endy a note about AI media, creative APIs, agents, developer tools, or a collaboration worth building.",
};

export const getRouteMeta = (path: string) => {
  const isProjectRoute = path.startsWith("/work/");
  const project = isProjectRoute ? getProjectBySlug(path.slice("/work/".length)) : undefined;
  const title = isProjectRoute
    ? project
      ? `${project.title} | Endurance Udoh (Endy)`
      : "Work | Endurance Udoh (Endy)"
    : path === "/404"
      ? "Page not found | Endurance Udoh (Endy)"
      : routeTitles[path] ?? "Page not found | Endurance Udoh (Endy)";
  const description = isProjectRoute
    ? project?.oneLiner
      ? `${project.oneLiner} A project by Endurance Udoh (Endy), creative engineer.`
      : "A project by Endurance Udoh (Endy), a creative engineer working with emerging AI and creative APIs."
    : routeDescriptions[path] ?? siteMeta.description;

  return {
    path,
    title,
    description,
    canonical: `${baseUrl}${path}`,
    image: `${baseUrl}${siteMeta.socialImage}`,
    imageWidth: 1200,
    imageHeight: 630,
    type: path === "/" || path === "/about" ? "profile" : "website",
    siteName: siteMeta.shortName,
    robots: path === "/404" ? "noindex, follow" : "index, follow",
  };
};

export type RouteMetaData = ReturnType<typeof getRouteMeta>;

export const getStructuredData = (path: string) => {
  const meta = getRouteMeta(path);
  const person = {
    "@type": "Person",
    "@id": personId,
    name: "Endurance Udoh",
    alternateName: ["Endy", "geniusendy"],
    url: `${baseUrl}/`,
    image: `${baseUrl}${siteMeta.socialImage}`,
    jobTitle: "Creative Engineer",
    description: siteMeta.description,
    knowsAbout: ["AI infrastructure", "Creative APIs", "AI media", "AI agents", "Model Context Protocol (MCP)", "Games", "Interactive prototypes", "Web3", "Developer tooling"],
    sameAs: ["https://x.com/geniusendy", "https://github.com/Devendurance", "https://t.me/devendurance", "https://medium.com/@devendurance", "https://substack.com/@geniusendy"],
  };
  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${baseUrl}/`,
    name: "Endy | Creative Engineer",
    description: siteMeta.description,
    inLanguage: "en",
    publisher: { "@id": personId },
  };
  const graph: Record<string, unknown>[] = [person, website];

  if (path === "/" || path === "/about") {
    graph.push({
      "@type": "ProfilePage",
      "@id": `${meta.canonical}#profilepage`,
      url: meta.canonical,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    });
  } else if (path === "/work") {
    graph.push({
      "@type": "CollectionPage",
      "@id": `${meta.canonical}#collectionpage`,
      url: meta.canonical,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: getPublicProjects().length,
        itemListElement: getPublicProjects().map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: `${baseUrl}/work/${project.slug}`,
        })),
      },
    });
  } else if (path === "/contributions") {
    graph.push({
      "@type": "CollectionPage",
      "@id": `${meta.canonical}#collectionpage`,
      url: meta.canonical,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: getPublishedContributions().length,
        itemListElement: getPublishedContributions().map((contribution, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: contribution.title,
        })),
      },
    });
  } else if (path.startsWith("/work/")) {
    const project = getProjectBySlug(path.slice("/work/".length));
    if (project) {
      graph.push({
        "@type": "WebPage",
        "@id": `${meta.canonical}#webpage`,
        url: meta.canonical,
        name: meta.title,
        description: meta.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.oneLiner,
          url: `${baseUrl}/work/${project.slug}`,
          creator: { "@id": personId },
        },
      });
    }
  }

  return { "@context": "https://schema.org", "@graph": graph };
};

export const escapeHeadText = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const buildSeoHead = (path: string) => {
  const meta = getRouteMeta(path);
  const structured = JSON.stringify(getStructuredData(path)).replace(/</g, "\\u003c");
  const title = escapeHeadText(meta.title);
  const description = escapeHeadText(meta.description);
  const image = escapeHeadText(meta.image);
  const canonical = escapeHeadText(meta.canonical);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta name="robots" content="${meta.robots}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:site_name" content="${escapeHeadText(meta.siteName)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${meta.imageWidth}" />`,
    `<meta property="og:image:height" content="${meta.imageHeight}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@geniusendy" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json" id="site-structured-data">${structured}</script>`,
  ].join("\n    ");
};
