import { describe, expect, it } from "vitest";
import {
  getContributionEmbed,
  getContributionHighlights,
  getContributionPreviewKind,
  getContributionPreviewVisual,
  getContributionVisual,
  getFeaturedProjects,
  getArchiveVisuals,
  getPublicProjects,
  getProjectBySlug,
  getProjectPreviewVisual,
  getPublishedContributions,
  getVerifiedContributionLinks,
  getVerifiedHackathonWinner,
  getVerifiedLiveLink,
  projects,
} from "@/lib/content";

describe("portfolio content selectors", () => {
  it("seeds the twenty confirmed projects and excludes Tekmer", () => {
    expect(projects.map((project) => project.title)).toEqual([
      "Nostos",
      "League of Sorcerers",
      "SignalCity",
      "CHog Royale",
      "Minerva Empire",
      "OmnisRouter",
      "Providus",
      "Metron",
      "JanusLabs",
      "Vawch",
      "Solyn",
      "Pluvio",
      "TERRAVEIN",
      "Steady",
      "Anghkooey",
      "Reflex",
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
      "League of Sorcerers",
      "SignalCity",
      "CHog Royale",
      "Minerva Empire",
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
      const liveLink = getVerifiedLiveLink(project);
      if (liveLink) {
        expect(liveLink.verification).toBe("verified");
        expect(liveLink.href).toMatch(/^https:\/\//);
      }
    }
    expect(getVerifiedLiveLink(projects.find((project) => project.slug === "chog-royale")!)).toMatchObject({ href: "https://chogroyale.vercel.app/", verification: "verified" });
    expect(getVerifiedLiveLink(projects.find((project) => project.slug === "league-of-sorcerers")!)).toMatchObject({ href: "https://geniusendy.itch.io/league-of-sorcerers", verification: "verified" });
    expect(getVerifiedLiveLink(projects.find((project) => project.slug === "minerva-empire")!)).toMatchObject({ href: "https://opengame.io/@geniusendy/minerva-empire", verification: "verified" });
  });

  it("exposes only verified hackathon winner proof links", () => {
    expect(getVerifiedHackathonWinner(projects.find((project) => project.slug === "omnisrouter")!)).toMatchObject({
      label: "Hackathon Winner",
      proofUrl: "https://x.com/geniusendy/status/2067828697135009982?s=20",
      verification: "verified",
    });
    expect(getVerifiedHackathonWinner(projects.find((project) => project.slug === "signalcity")!)).toMatchObject({
      label: "Hackathon Winner",
      proofUrl: "https://x.com/geniusendy/status/2079227318409601227?s=20",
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

  it("keeps the featured game entries verified", () => {
    const expectations = {
      "league-of-sorcerers": { oneLiner: "An anime-inspired, third-person action RPG built in Unreal Engine 5.8 for the 2026 Epic AI MegaJam.", live: "https://geniusendy.itch.io/league-of-sorcerers" },
      "chog-royale": { oneLiner: "A real-time card and tower strategy game with battle decks, commanders, and troops, made with Devin for the Loadout.xyz game jam.", live: "https://chogroyale.vercel.app/" },
      "minerva-empire": { oneLiner: "A kingdom-builder MMO built for the OpenGame jam.", live: "https://opengame.io/@geniusendy/minerva-empire" },
    } as const;

    for (const [slug, expected] of Object.entries(expectations)) {
      const project = projects.find((item) => item.slug === slug)!;
      expect(project.featured).toBe(true);
      expect(project.oneLiner).toBe(expected.oneLiner);
      expect(project.verification.fields?.oneLiner).toBe("verified");
      expect(project.featuredVisual?.verification).toBe("verified");
      expect(project.featuredVisual?.alt.length).toBeGreaterThan(0);
      expect(getVerifiedLiveLink(project)?.href).toBe(expected.live);
      const visuals = getArchiveVisuals(project);
      expect(visuals).toHaveLength(1);
      expect(visuals[0].fullPage?.verification === "verified").toBe(slug !== "chog-royale");
    }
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

describe("contribution archive selectors", () => {
  it("lists the seventeen published contributions in editorial order", () => {
    expect(getPublishedContributions().map((contribution) => contribution.slug)).toEqual([
      "telepi-v050-model-discovery",
      "pi-antigravity-opencode-telegram",
      "openbot-setup-guide",
      "reason-machines-3d-rpg",
      "claude-chatgpt-workflow",
      "hermes-agents-openbot-mobile",
      "reason-machines-fps",
      "league-of-sorcerers",
      "kaigen-3d-minerva-empire",
      "minerva-empire-build-log",
      "chog-royale",
      "openbot-spec-commercial",
      "openbot-commercial-bts",
      "reasonbot-spec-ad",
      "openbot-character-studies",
      "starglade",
      "beancat-ai-review",
    ]);
  });

  it("keeps slugs unique and every primary link verified https", () => {
    const slugs = getPublishedContributions().map((contribution) => contribution.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const contribution of getPublishedContributions()) {
      const links = getVerifiedContributionLinks(contribution);
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) expect(link.href).toMatch(/^https:\/\//);
    }
  });

  it("prefers a verified full-page capture for the contribution preview", () => {
    const sorcerers = getPublishedContributions().find((contribution) => contribution.slug === "league-of-sorcerers")!;
    const visual = getContributionVisual(sorcerers)!;
    expect(visual.verification).toBe("verified");
    expect(visual.alt.length).toBeGreaterThan(0);
    expect(getContributionPreviewVisual(sorcerers)?.src).toBe(visual.fullPage?.src);

    const guide = getPublishedContributions().find((contribution) => contribution.slug === "openbot-setup-guide")!;
    expect(getContributionVisual(guide)?.verification).toBe("verified");
    expect(getContributionPreviewVisual(guide)?.src).toBe(getContributionVisual(guide)?.src);
  });

  it("exposes only the verified itch widget as an embed", () => {
    const embedded = getPublishedContributions().filter((contribution) => getContributionEmbed(contribution));
    expect(embedded.map((contribution) => contribution.slug)).toEqual(["league-of-sorcerers"]);
    expect(getContributionEmbed(embedded[0])).toMatchObject({
      provider: "itch",
      src: "https://itch.io/embed/5377113",
      href: "https://geniusendy.itch.io/league-of-sorcerers",
      verification: "verified",
    });

    const sorcerers = embedded[0];
    expect(getContributionEmbed({
      ...sorcerers,
      embed: { ...sorcerers.embed!, verification: "partial" },
    })).toBeUndefined();
  });

  it("keeps homepage highlights to three verified entries", () => {
    const highlights = getContributionHighlights();
    expect(highlights).toHaveLength(3);
    expect(highlights).toEqual(getPublishedContributions().slice(0, 3));
  });

  it("labels previews by source so media is never called a capture", () => {
    const bySlug = (slug: string) => getPublishedContributions().find((contribution) => contribution.slug === slug)!;
    expect(getContributionPreviewKind(bySlug("league-of-sorcerers"))).toBe("embed");
    expect(getContributionPreviewKind(bySlug("kaigen-3d-minerva-empire"))).toBe("page-capture");
    expect(getContributionPreviewKind(bySlug("openbot-setup-guide"))).toBe("post-media");
  });

  it("groups AI generations under their own category with verified post media", () => {
    const aiGenerations = getPublishedContributions().filter((contribution) => contribution.type === "ai-generation");
    expect(aiGenerations.map((contribution) => contribution.slug)).toEqual([
      "openbot-spec-commercial",
      "openbot-commercial-bts",
      "reasonbot-spec-ad",
      "openbot-character-studies",
    ]);
    for (const contribution of aiGenerations) {
      const visual = getContributionVisual(contribution);
      expect(visual?.verification).toBe("verified");
      expect(visual?.alt.length).toBeGreaterThan(0);
      expect(getContributionPreviewKind(contribution)).toBe("post-media");
    }
  });

  it("keeps Starglade alongside the other games", () => {
    const games = getPublishedContributions().filter((contribution) => contribution.type === "game");
    expect(games.map((contribution) => contribution.slug)).toEqual(["league-of-sorcerers", "chog-royale", "starglade"]);
    expect(getVerifiedContributionLinks(games[2])[0].href).toBe("https://x.com/geniusendy/status/2133279901847351666");
  });

  it("files the Beancat AI review under reviews with a link to the commercial", () => {
    const review = getPublishedContributions().find((contribution) => contribution.slug === "beancat-ai-review")!;
    expect(review.type).toBe("review");
    expect(getContributionPreviewKind(review)).toBe("post-media");
    expect(getVerifiedContributionLinks(review).map((link) => link.href)).toEqual([
      "https://x.com/geniusendy/status/2135150698363015186",
      "https://x.com/geniusendy/status/2135138648307998959",
    ]);
  });
});
