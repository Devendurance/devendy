import { siteMeta } from "@/content/site";

const titles: Record<string, string> = { "/": siteMeta.title, "/work": "Work archive | Endy", "/contributions": "Contributions | Endy", "/about": "About | Endy", "/contact": "Contact | Endy" };

export const getRouteMeta = (path: string) => ({
  path,
  title: path.startsWith("/work/") ? "Case study | Endy" : titles[path] ?? "Field note | Endy",
  description: path === "/contact" ? "Send Endy a note about AI media, creative APIs, agents, developer tools, or a collaboration worth building." : siteMeta.description,
  canonical: `${siteMeta.siteUrl.replace(/\/$/, "")}${path}`,
  image: `${siteMeta.siteUrl.replace(/\/$/, "")}${siteMeta.socialImage}`,
});
