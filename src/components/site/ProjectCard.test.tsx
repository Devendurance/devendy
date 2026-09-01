import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/site/ProjectCard";
import type { Project, ProjectVisual } from "@/content/types";

const visual = (src: string, alt: string): ProjectVisual => ({
  src,
  alt,
  width: 1600,
  height: 1000,
  focalPosition: "top center",
  verification: "verified",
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
  });

  it("renders an internal case-study action only for published projects", () => {
    renderCard(project({ publication: "published" }));

    expect(screen.getByRole("link", { name: /read case study/i })).toHaveAttribute("href", "/work/sample");
    expect(screen.queryByText("Details are being prepared")).not.toBeInTheDocument();
  });
});
