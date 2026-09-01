import { siteMeta } from "@/content/site";

const titles: Record<string, string> = { "/": siteMeta.title, "/work": "Work archive | Endy", "/contributions": "Contributions | Endy", "/about": "About | Endy", "/contact": "Contact | Endy" };

export const getRouteMeta = (path: string) => ({
  path,
  title: path.startsWith("/work/") ? "Case study | Endy" : titles[path] ?? "Field note | Endy",
  description: path === "/contact" ? "Send Endy a technical collaboration note about AI infrastructure, agentic systems, developer tooling, or fintech." : siteMeta.description,
  canonical: `${siteMeta.siteUrl.replace(/\/$/, "")}${path}`,
  image: `${siteMeta.siteUrl.replace(/\/$/, "")}${siteMeta.socialImage}`,
});
