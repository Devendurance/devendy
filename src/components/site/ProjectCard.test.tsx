import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/site/ProjectCard";
import type { Project, ProjectVisual } from "@/content/types";

const visual = (src: string, alt: string, fullPage?: Partial<ProjectVisual>): ProjectVisual => ({
  src,
  alt,
  width: 1600,
  height: 1000,
  focalPosition: "top center",
  verification: "verified",
  ...fullPage,
});

const project = (overrides: Partial<Project> = {}): Project => ({
  slug: "sample",
  title: "Sample Project",
  featured: false,
  publication: "listed",
  oneLiner: "A verified project preview.",
  domains: [],
  ecosystems: [],
  stack: [],
  evidence: [],
  links: [],
  metrics: [],
  awards: [],
  verification: { overall: "unverified", fields: { oneLiner: "verified" } },
  ...overrides,
});

const renderCard = (item: Project) => render(<MemoryRouter><ProjectCard project={item} index={0} /></MemoryRouter>);

describe("ProjectCard", () => {
  it("renders one verified screenshot and a safe verified live link", () => {
    renderCard(project({
      slug: "nostos",
      title: "Nostos",
      featuredVisual: visual("/nostos.png", "Nostos homepage showing vault terms."),
      links: [{ label: "View project", href: "https://www.usenostos.xyz/", kind: "live", verification: "verified" }],
    }));

    expect(screen.getByRole("img", { name: "Nostos homepage showing vault terms." })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /next nostos screenshot/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view live project/i })).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: /view live project/i })).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByRole("button", { name: "Open Nostos screenshot preview" })).toBeInTheDocument();
  });

  it("renders a verified hackathon winner proof ribbon outside the preview trigger", () => {
    renderCard(project({
      slug: "omnisrouter",
      title: "OmnisRouter",
      featuredVisual: visual("/omnis-router.png", "OmnisRouter homepage screenshot."),
      awards: [{ kind: "hackathon-winner", label: "Hackathon Winner", proofUrl: "https://x.com/geniusendy/status/2067828697135009982?s=20", verification: "verified" }],
    }));

    const ribbon = screen.getByRole("link", { name: "Hackathon Winner, view proof for OmnisRouter" });
    expect(ribbon).toHaveAttribute("href", "https://x.com/geniusendy/status/2067828697135009982?s=20");
    expect(ribbon).toHaveAttribute("target", "_blank");
    expect(ribbon).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText("Hackathon Winner", { selector: ".project-award-ribbon-label" })).toBeInTheDocument();
    expect(screen.getByText("View proof", { selector: ".project-award-ribbon-proof" })).toBeInTheDocument();
    expect(ribbon.closest(".project-gallery-frame")?.querySelector(".project-gallery-trigger")?.contains(ribbon)).toBe(false);
  });

  it("supports click and keyboard navigation for multiple screenshots", () => {
    renderCard(project({
      archiveVisuals: [visual("/one.png", "First project view."), visual("/two.png", "Second project view.")],
      verification: { overall: "unverified", fields: { oneLiner: "verified", archiveVisuals: "verified" } },
    }));

    const gallery = screen.getByRole("figure");
    expect(screen.getByRole("img", { name: "First project view." })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next Sample Project screenshot" }));
    expect(screen.getByRole("img", { name: "Second project view." })).toBeInTheDocument();
    fireEvent.keyDown(gallery, { key: "ArrowLeft" });
    expect(screen.getByRole("img", { name: "First project view." })).toBeInTheDocument();
  });

  it("keeps missing visuals and unverified links truthful", () => {
    renderCard(project({ links: [{ label: "View project", href: "http://example.com", kind: "live", verification: "unverified" }] }));

    expect(screen.getByRole("img", { name: "Sample Project visual being prepared" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /view live project/i })).not.toBeInTheDocument();
    expect(screen.getByText("Visual being prepared")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /open sample project screenshot preview/i })).not.toBeInTheDocument();
  });

  it("renders an internal case-study action only for published projects", () => {
    renderCard(project({ publication: "published" }));

    expect(screen.getByRole("link", { name: /read case study/i })).toHaveAttribute("href", "/work/sample");
    expect(screen.queryByText("Details are being prepared")).not.toBeInTheDocument();
  });

  it("opens a labelled dialog and prefers a verified full-page asset", async () => {
    renderCard(project({
      slug: "nostos",
      title: "Nostos",
      featuredVisual: visual("/thumb.png", "Nostos thumbnail.", {
        fullPage: { src: "/full-page.webp", alt: "Nostos full page capture.", width: 1440, height: 3000, verification: "verified" },
      }),
      links: [],
    }));

    const trigger = screen.getByRole("button", { name: "Open Nostos screenshot preview" });
    fireEvent.click(trigger);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "PROJECT 01 / Nostos" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Nostos full page screenshot" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Nostos full page capture." })).toHaveAttribute("src", "/full-page.webp");
    expect(screen.queryByRole("button", { name: /next nostos screenshot/i })).not.toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(document.activeElement).toBe(trigger);
  });

  it("falls back to the verified thumbnail when a full-page asset is unverified", async () => {
    renderCard(project({
      featuredVisual: visual("/thumb.png", "Thumbnail capture.", {
        fullPage: { src: "/unverified.webp", alt: "Unverified capture.", width: 1440, height: 3000, verification: "unverified" },
      }),
    }));
    fireEvent.click(screen.getByRole("button", { name: /open sample project screenshot preview/i }));
    expect(await screen.findByRole("img", { name: "Thumbnail capture." })).toHaveAttribute("src", "/thumb.png");
  });

  it("falls back to the verified thumbnail when a full-page capture fails", async () => {
    renderCard(project({
      featuredVisual: visual("/thumb.png", "Thumbnail capture.", {
        fullPage: { src: "/broken.webp", alt: "Full page capture.", width: 1440, height: 3000, verification: "verified" },
      }),
    }));
    fireEvent.click(screen.getByRole("button", { name: /open sample project screenshot preview/i }));
    const fullPageImage = await screen.findByRole("img", { name: "Full page capture." });
    fireEvent.error(fullPageImage);
    await waitFor(() => expect(screen.getByRole("img", { name: "Thumbnail capture." })).toHaveAttribute("src", "/thumb.png"));
  });

  it("keeps FullRoar preview link-free and Arete noninteractive", async () => {
    renderCard(project({ title: "FullRoar", featuredVisual: visual("/fullroar.png", "FullRoar screenshot.") }));
    fireEvent.click(screen.getByRole("button", { name: "Open FullRoar screenshot preview" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /view live project/i })).not.toBeInTheDocument();
  });

  it("routes dialog wheel gestures to the preview and contains boundary overscroll", async () => {
    renderCard(project({ featuredVisual: visual("/preview.png", "Preview screenshot.") }));
    fireEvent.click(screen.getByRole("button", { name: "Open Sample Project screenshot preview" }));
    await screen.findByRole("dialog");

    const scroller = screen.getByRole("region", { name: "Sample Project full page screenshot" });
    const header = screen.getByRole("banner");
    Object.defineProperties(scroller, {
      clientHeight: { configurable: true, value: 200 },
      scrollHeight: { configurable: true, value: 1000 },
      scrollTop: { configurable: true, writable: true, value: 0 },
    });

    fireEvent.wheel(header, { deltaY: 120 });
    expect(scroller.scrollTop).toBe(120);

    scroller.scrollTop = 800;
    const boundaryWheel = new Event("wheel", { bubbles: true, cancelable: true });
    Object.defineProperty(boundaryWheel, "deltaY", { value: 200 });
    scroller.dispatchEvent(boundaryWheel);
    expect(boundaryWheel.defaultPrevented).toBe(true);
    expect(scroller.scrollTop).toBe(800);
  });

  it("contains touch gestures and routes chrome swipes to the preview", async () => {
    renderCard(project({ featuredVisual: visual("/preview.png", "Preview screenshot.") }));
    fireEvent.click(screen.getByRole("button", { name: "Open Sample Project screenshot preview" }));
    await screen.findByRole("dialog");

    const scroller = screen.getByRole("region", { name: "Sample Project full page screenshot" });
    const header = screen.getByRole("banner");
    Object.defineProperties(scroller, {
      clientHeight: { configurable: true, value: 200 },
      scrollHeight: { configurable: true, value: 1000 },
      scrollTop: { configurable: true, writable: true, value: 0 },
    });

    const touchStart = new Event("touchstart", { bubbles: true, cancelable: true });
    Object.defineProperty(touchStart, "touches", { value: [{ clientY: 300 }] });
    header.dispatchEvent(touchStart);
    const touchMove = new Event("touchmove", { bubbles: true, cancelable: true });
    Object.defineProperty(touchMove, "touches", { value: [{ clientY: 200 }] });
    header.dispatchEvent(touchMove);
    expect(scroller.scrollTop).toBe(100);

    scroller.scrollTop = 0;
    const boundaryStart = new Event("touchstart", { bubbles: true, cancelable: true });
    Object.defineProperty(boundaryStart, "touches", { value: [{ clientY: 200 }] });
    scroller.dispatchEvent(boundaryStart);
    const boundaryMove = new Event("touchmove", { bubbles: true, cancelable: true });
    Object.defineProperty(boundaryMove, "touches", { value: [{ clientY: 300 }] });
    scroller.dispatchEvent(boundaryMove);
    expect(boundaryMove.defaultPrevented).toBe(true);
  });
});
