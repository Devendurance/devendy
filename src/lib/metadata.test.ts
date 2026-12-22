import { describe, expect, it } from "vitest";
import { getRouteMeta } from "@/lib/metadata";

describe("route metadata", () => {
  it("returns a route-specific title and canonical path", () => {
    expect(getRouteMeta("/work")).toMatchObject({ title: "Work archive | Endy", path: "/work" });
    expect(getRouteMeta("/work/nostos").title).toBe("Case study | Endy");
    expect(getRouteMeta("/").title).toBe("Endy | Creative Engineer working with AI and creative APIs");
    expect(getRouteMeta("/").description).toBe("Endy is a creative engineer building with emerging AI and creative APIs, then sharing prototypes, games, demos, guides, and the engineering behind them.");
    expect(getRouteMeta("/contact").description).toBe("Send Endy a note about AI media, creative APIs, agents, developer tools, or a collaboration worth building.");
  });
});
