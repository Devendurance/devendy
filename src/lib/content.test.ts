import { describe, expect, it } from "vitest";
import {
  getFeaturedProjects,
  getArchiveVisuals,
  getPublicProjects,
  getProjectBySlug,
  getVerifiedLiveLink,
  projects,
} from "@/lib/content";

describe("portfolio content selectors", () => {
  it("seeds the nine confirmed projects and excludes Tekmer", () => {
    expect(projects.map((project) => project.title)).toEqual([
      "Nostos",
      "OmnisRouter",
      "SignalCity",
      "Providus",
      "Metron",
      "FullRoar",
      "Vindex",
      "Arete",
      "Sigillum",
    ]);
    expect(projects.some((project) => project.title === "Tekmer")).toBe(false);
  });

  it("returns the five editorially featured projects in order", () => {
    expect(getFeaturedProjects().map((project) => project.title)).toEqual([
      "Nostos",
      "OmnisRouter",
      "SignalCity",
      "Providus",
      "Metron",
    ]);
  });

  it("keeps drafts out of public selectors and case-study lookup", () => {
    expect(getPublicProjects().every((project) => project.publication !== "draft")).toBe(true);
    expect(getProjectBySlug("nostos")?.publication).toBe("listed");
    expect(getProjectBySlug("nostos")?.caseStudy).toBeUndefined();
    expect(getProjectBySlug("missing")).toBeUndefined();
  });

  it("keeps supplied featured previews and live links individually verified", () => {
    for (const project of getFeaturedProjects()) {
      expect(project.featuredVisual?.verification).toBe("verified");
      expect(project.verification.fields?.oneLiner).toBe("verified");
      expect(getVerifiedLiveLink(project)?.verification).toBe("verified");
      expect(getVerifiedLiveLink(project)?.href).toMatch(/^https:\/\//);
    }
  });

  it("falls back from archive visuals to each project's verified featured visual", () => {
    for (const project of getFeaturedProjects()) {
      expect(getArchiveVisuals(project)).toHaveLength(1);
      expect(getArchiveVisuals(project)[0]).toEqual(project.featuredVisual);
    }
    expect(getArchiveVisuals(projects.find((project) => project.slug === "fullroar")!)).toHaveLength(0);
  });
});
