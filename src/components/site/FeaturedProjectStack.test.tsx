import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FeaturedProjectStack } from "@/components/site/FeaturedProjectStack";
import { getFeaturedProjects } from "@/lib/content";

describe("FeaturedProjectStack", () => {
  it("starts with the first featured project and exposes one tabpanel", () => {
    render(<FeaturedProjectStack projects={getFeaturedProjects()} />);

    expect(screen.getByRole("tab", { name: "Project 01, Nostos" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByRole("tab")).toHaveLength(5);
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    expect(screen.getByRole("tabpanel")).toHaveAttribute("data-project-slug", "nostos");
    expect(screen.getByAltText(/Nostos website homepage/i)).toBeInTheDocument();
  });

  it("brings a selected project forward and moves the prior sheet underneath", () => {
    render(<FeaturedProjectStack projects={getFeaturedProjects()} />);

    fireEvent.click(screen.getByRole("tab", { name: "Project 02, OmnisRouter" }));

    expect(screen.getByRole("tabpanel")).toHaveAttribute("data-project-slug", "omnisrouter");
    expect(screen.getByRole("tab", { name: "Project 02, OmnisRouter" })).toHaveAttribute("aria-selected", "true");
    expect(document.querySelector(".project-stack-sheet-back-1")?.textContent).toContain("Nostos");
  });

  it("supports roving keyboard activation", () => {
    render(<FeaturedProjectStack projects={getFeaturedProjects()} />);
    const firstTab = screen.getByRole("tab", { name: "Project 01, Nostos" });

    fireEvent.keyDown(firstTab, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Project 02, OmnisRouter" })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(screen.getByRole("tab", { name: "Project 02, OmnisRouter" }), { key: "End" });
    expect(screen.getByRole("tab", { name: "Project 05, Metron" })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(screen.getByRole("tab", { name: "Project 05, Metron" }), { key: "Home" });
    expect(screen.getByRole("tab", { name: "Project 01, Nostos" })).toHaveAttribute("aria-selected", "true");
  });

  it("opens each verified live project in a safe new tab", () => {
    render(<FeaturedProjectStack projects={getFeaturedProjects()} />);

    const link = screen.getByRole("link", { name: /View project/i });
    expect(link).toHaveAttribute("href", "https://www.usenostos.xyz/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveClass("button-primary");
  });

  it("shows proof ribbons only for the active winning projects", () => {
    render(<FeaturedProjectStack projects={getFeaturedProjects()} />);

    expect(screen.queryByRole("link", { name: /Hackathon Winner, view proof/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Project 02, OmnisRouter" }));
    expect(screen.getByRole("link", { name: "Hackathon Winner, view proof for OmnisRouter" })).toHaveAttribute("href", "https://x.com/geniusendy/status/2067828697135009982?s=20");
    expect(document.querySelectorAll(".project-stack-sheet-back a")).toHaveLength(0);

    fireEvent.click(screen.getByRole("tab", { name: "Project 03, SignalCity" }));
    expect(screen.getByRole("link", { name: "Hackathon Winner, view proof for SignalCity" })).toHaveAttribute("href", "https://x.com/geniusendy/status/2079227318409601227?s=20");
    fireEvent.click(screen.getByRole("tab", { name: "Project 04, Providus" }));
    expect(screen.queryByRole("link", { name: /Hackathon Winner, view proof/i })).not.toBeInTheDocument();
  });
});
