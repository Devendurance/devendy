import { describe, expect, it } from "vitest";
import {
  getFeaturedProjects,
  getArchiveVisuals,
  getPublicProjects,
  getProjectBySlug,
  getProjectPreviewVisual,
  getVerifiedHackathonWinner,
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

  it("exposes only verified hackathon winner proof links", () => {
    expect(getVerifiedHackathonWinner(projects.find((project) => project.slug === "omnisrouter")!)).toMatchObject({
      label: "Hackathon Winner",
      proofUrl: "https://x.com/devendyyy/status/2067828697135009982?s=20",
      verification: "verified",
    });
    expect(getVerifiedHackathonWinner(projects.find((project) => project.slug === "signalcity")!)).toMatchObject({
      label: "Hackathon Winner",
      proofUrl: "https://x.com/devendyyy/status/2079227318409601227?s=20",
      verification: "verified",
    });

    for (const project of projects.filter((item) => !["omnisrouter", "signalcity"].includes(item.slug))) {
      expect(getVerifiedHackathonWinner(project)).toBeUndefined();
    }

    const unverified = projects.find((project) => project.slug === "omnisrouter")!;
    expect(getVerifiedHackathonWinner({
      ...unverified,
      awards: [{ ...unverified.awards[0], verification: "partial" }],
    })).toBeUndefined();
  });

  it("prefers verified full-page captures and falls back safely", () => {
    const visual = {
      src: "/thumb.png",
      alt: "Thumbnail",
      width: 1600,
      height: 1000,
      verification: "verified" as const,
      fullPage: { src: "/full.webp", alt: "Full page", width: 1440, height: 3000, verification: "verified" as const },
    };
    expect(getProjectPreviewVisual(visual).src).toBe("/full.webp");
    expect(getProjectPreviewVisual({ ...visual, fullPage: { ...visual.fullPage, verification: "partial" } }).src).toBe("/thumb.png");
  });

  it("falls back from archive visuals to each project's verified featured visual", () => {
    for (const project of getFeaturedProjects()) {
      expect(getArchiveVisuals(project)).toHaveLength(1);
      expect(getArchiveVisuals(project)[0]).toEqual(project.featuredVisual);
    }
  });

  it("keeps supplied archive visuals and links individually verified", () => {
    const previewLines = {
      fullroar: "Every match at full roar.",
      vindex: "Detect the threat. Execute the escape.",
      sigillum: "Proof before permission.",
    } as const;

    for (const [slug, oneLiner] of Object.entries(previewLines)) {
      const project = projects.find((item) => item.slug === slug)!;
      const visuals = getArchiveVisuals(project);

      expect(project.publication).toBe("listed");
      expect(project.caseStudy).toBeUndefined();
      expect(project.oneLiner).toBe(oneLiner);
      expect(visuals).toHaveLength(1);
      expect(visuals[0].verification).toBe("verified");
      expect(visuals[0].alt.length).toBeGreaterThan(0);
      expect(visuals[0].width).toBeGreaterThan(0);
      expect(visuals[0].height).toBeGreaterThan(0);
      if (slug !== "fullroar") {
        expect(visuals[0].fullPage?.verification).toBe("verified");
        expect(visuals[0].fullPage?.alt.length).toBeGreaterThan(0);
      }
      expect(project.verification.fields?.archiveVisuals).toBe("verified");
      expect(project.verification.fields?.oneLiner).toBe("verified");
    }

    expect(getVerifiedLiveLink(projects.find((project) => project.slug === "fullroar")!)).toBeUndefined();
    expect(getVerifiedLiveLink(projects.find((project) => project.slug === "arete")!)).toBeUndefined();
    expect(getVerifiedLiveLink(projects.find((project) => project.slug === "vindex")!)).toMatchObject({
      href: "https://usevindex.vercel.app/",
      verification: "verified",
    });
    expect(getVerifiedLiveLink(projects.find((project) => project.slug === "sigillum")!)).toMatchObject({
      href: "https://usesigillum.vercel.app/",
      verification: "verified",
    });
  });

  it("keeps Arete truthful until an approved visual is available", () => {
    const arete = projects.find((project) => project.slug === "arete")!;
    expect(getArchiveVisuals(arete)).toHaveLength(0);
    expect(arete.oneLiner).toBeUndefined();
    expect(arete.summary).toBeUndefined();
    expect(arete.domains).toEqual([]);
    expect(arete.stack).toEqual([]);
  });
});
