import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteMeta } from "@/content/site";
import { getRouteMeta } from "@/lib/metadata";

export default function RouteMeta() {
  const location = useLocation();
  useEffect(() => {
    const meta = getRouteMeta(location.pathname);
    document.title = meta.title;
    const ensure = (selector: string, create: () => HTMLElement) => document.head.querySelector(selector) ?? document.head.appendChild(create());
    const favicon = ensure('link[rel="icon"]', () => { const node = document.createElement("link"); node.setAttribute("rel", "icon"); return node; });
    favicon.setAttribute("type", "image/webp");
    favicon.setAttribute("href", siteMeta.favicon);
    const descriptionTag = ensure('meta[name="description"]', () => { const node = document.createElement("meta"); node.setAttribute("name", "description"); return node; });
    descriptionTag.setAttribute("content", meta.description);
    const canonical = ensure('link[rel="canonical"]', () => { const node = document.createElement("link"); node.setAttribute("rel", "canonical"); return node; });
    canonical.setAttribute("href", meta.canonical);
    const ogTitle = ensure('meta[property="og:title"]', () => { const node = document.createElement("meta"); node.setAttribute("property", "og:title"); return node; });
    ogTitle.setAttribute("content", meta.title);
    const ogDescription = ensure('meta[property="og:description"]', () => { const node = document.createElement("meta"); node.setAttribute("property", "og:description"); return node; });
    ogDescription.setAttribute("content", meta.description);
    const ogUrl = ensure('meta[property="og:url"]', () => { const node = document.createElement("meta"); node.setAttribute("property", "og:url"); return node; });
    ogUrl.setAttribute("content", meta.canonical);
    const ogImage = ensure('meta[property="og:image"]', () => { const node = document.createElement("meta"); node.setAttribute("property", "og:image"); return node; });
    ogImage.setAttribute("content", meta.image);
    const twitterTitle = ensure('meta[name="twitter:title"]', () => { const node = document.createElement("meta"); node.setAttribute("name", "twitter:title"); return node; });
    twitterTitle.setAttribute("content", meta.title);
    const twitterDescription = ensure('meta[name="twitter:description"]', () => { const node = document.createElement("meta"); node.setAttribute("name", "twitter:description"); return node; });
    twitterDescription.setAttribute("content", meta.description);
    const twitterImage = ensure('meta[name="twitter:image"]', () => { const node = document.createElement("meta"); node.setAttribute("name", "twitter:image"); return node; });
    twitterImage.setAttribute("content", meta.image);
  }, [location.pathname]);
  return null;
}
