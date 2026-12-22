import { describe, expect, it } from "vitest";
import { buildSeoHead, getRouteMeta, getStructuredData } from "@/lib/metadata";

describe("route metadata", () => {
  it("returns a route-specific title and canonical path", () => {
    expect(getRouteMeta("/work")).toMatchObject({ title: "Work archive | Endurance Udoh (Endy)", path: "/work", canonical: "https://www.devendy.xyz/work" });
    expect(getRouteMeta("/work/nostos").title).toBe("Nostos | Endurance Udoh (Endy)");
    expect(getRouteMeta("/work/chog-royale").description).toBe("A real-time card and tower strategy game with battle decks, commanders, and troops, made with Devin for the Loadout.xyz game jam. A project by Endurance Udoh (Endy), creative engineer.");
    expect(getRouteMeta("/about").title).toBe("About Endurance Udoh (Endy) | Creative Engineer");
    expect(getRouteMeta("/").title).toBe("Endy (Endurance Udoh) | Creative Engineer working with AI and creative APIs");
    expect(getRouteMeta("/").description).toBe("Endurance Udoh, known as Endy, is a creative engineer building with emerging AI and creative APIs, then sharing prototypes, games, demos, guides, and the engineering behind them.");
    expect(getRouteMeta("/").canonical).toBe("https://www.devendy.xyz/");
    expect(getRouteMeta("/").image).toBe("https://www.devendy.xyz/og-cover.png");
    expect(getRouteMeta("/contact").description).toBe("Send Endy a note about AI media, creative APIs, agents, developer tools, or a collaboration worth building.");
    expect(getRouteMeta("/").robots).toBe("index, follow");
    expect(getRouteMeta("/404").robots).toBe("noindex, follow");
    expect(getRouteMeta("/404").title).toBe("Page not found | Endurance Udoh (Endy)");
  });

  it("builds a structured data graph that links the person to the site and pages", () => {
    const graph = getStructuredData("/")["@graph"] as Array<Record<string, unknown>>;
    const person = graph.find((node) => node["@type"] === "Person")!;
    expect(person.name).toBe("Endurance Udoh");
    expect(person.alternateName).toEqual(["Endy", "geniusendy"]);
    expect(person.sameAs).toEqual(["https://x.com/geniusendy", "https://github.com/Devendurance", "https://t.me/devendurance", "https://medium.com/@devendurance", "https://substack.com/@geniusendy"]);
    expect(graph.map((node) => node["@type"])).toEqual(["Person", "WebSite", "ProfilePage"]);

    const workGraph = getStructuredData("/work")["@graph"] as Array<Record<string, unknown>>;
    const collection = workGraph.find((node) => node["@type"] === "CollectionPage")!;
    const list = collection.mainEntity as { numberOfItems: number; itemListElement: Array<{ name: string; url: string }> };
    expect(list.numberOfItems).toBe(20);
    expect(list.itemListElement[0]).toEqual({ "@type": "ListItem", position: 1, name: "Nostos", url: "https://www.devendy.xyz/work/nostos" });

    const projectGraph = getStructuredData("/work/league-of-sorcerers")["@graph"] as Array<Record<string, unknown>>;
    expect(projectGraph.map((node) => node["@type"])).toEqual(["Person", "WebSite", "WebPage"]);
  });

  it("renders head tags for crawlers without a browser", () => {
    const head = buildSeoHead("/about");
    expect(head).toContain("<title>About Endurance Udoh (Endy) | Creative Engineer</title>");
    expect(head).toContain('<link rel="canonical" href="https://www.devendy.xyz/about" />');
    expect(head).toContain('<meta property="og:type" content="profile" />');
    expect(head).toContain('id="site-structured-data"');
    expect(head).toContain('"name":"Endurance Udoh"');
  });
});
