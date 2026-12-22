import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getRouteMeta, getStructuredData } from "@/lib/metadata";

export default function RouteMeta() {
  const location = useLocation();
  useEffect(() => {
    const meta = getRouteMeta(location.pathname);
    document.title = meta.title;
    const ensure = (selector: string, create: () => HTMLElement) => document.head.querySelector(selector) ?? document.head.appendChild(create());
    const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
      const tag = ensure(selector, () => {
        const node = document.createElement("meta");
        node.setAttribute(attr, key);
        return node;
      });
      tag.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', "name", "description", meta.description);
    setMeta('meta[name="robots"]', "name", "robots", "index, follow");
    const canonical = ensure('link[rel="canonical"]', () => {
      const node = document.createElement("link");
      node.setAttribute("rel", "canonical");
      return node;
    });
    canonical.setAttribute("href", meta.canonical);
    setMeta('meta[property="og:type"]', "property", "og:type", meta.type);
    setMeta('meta[property="og:site_name"]', "property", "og:site_name", meta.siteName);
    setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    setMeta('meta[property="og:url"]', "property", "og:url", meta.canonical);
    setMeta('meta[property="og:image"]', "property", "og:image", meta.image);
    setMeta('meta[property="og:image:width"]', "property", "og:image:width", String(meta.imageWidth));
    setMeta('meta[property="og:image:height"]', "property", "og:image:height", String(meta.imageHeight));
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:site"]', "name", "twitter:site", "@geniusendy");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", meta.image);
    const structured = ensure("script#site-structured-data", () => {
      const node = document.createElement("script");
      node.id = "site-structured-data";
      node.setAttribute("type", "application/ld+json");
      return node;
    });
    structured.textContent = JSON.stringify(getStructuredData(location.pathname));
  }, [location.pathname]);
  return null;
}
