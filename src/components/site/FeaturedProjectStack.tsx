import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import gsap from "gsap";
import type { Project } from "@/content/types";
import { getVerifiedHackathonWinner, getVerifiedLiveLink } from "@/lib/content";
import { ProjectAwardRibbon } from "@/components/site/ProjectAwardRibbon";

type FeaturedProjectStackProps = {
  projects: Project[];
};

const projectNumber = (projects: Project[], slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return String(index + 1).padStart(2, "0");
};

export function FeaturedProjectStack({ projects }: FeaturedProjectStackProps) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");
  const [stackOrder, setStackOrder] = useState(() => projects.map((project) => project.slug));
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRef = useRef<HTMLElement | null>(null);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !panelRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(panelRef.current, { opacity: 0.72, y: 16 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" });
    }, panelRef);
    return () => ctx.revert();
  }, [activeSlug]);

  if (projects.length === 0) return null;

  const activeProject = projects.find((project) => project.slug === activeSlug) ?? projects[0];
  const orderedProjects = stackOrder
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));
  const activeIndex = projects.findIndex((project) => project.slug === activeProject.slug);
  const liveLink = getVerifiedLiveLink(activeProject);
  const award = getVerifiedHackathonWinner(activeProject);

  const selectProject = (slug: string) => {
    if (slug === activeProject.slug) return;
    setStackOrder((current) => [slug, ...current.filter((item) => item !== slug)]);
    setActiveSlug(slug);
  };

  const focusProject = (slug: string) => {
    selectProject(slug);
    if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(() => tabRefs.current[slug]?.focus());
    else tabRefs.current[slug]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % projects.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + projects.length) % projects.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = projects.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    focusProject(projects[nextIndex].slug);
  };

  return (
    <section className="featured-project-stack" aria-label="Featured project stack">
      <div className="project-stack-tabs" role="tablist" aria-label="Featured projects">
        {projects.map((project, index) => {
          const number = String(index + 1).padStart(2, "0");
          const selected = project.slug === activeProject.slug;
          return (
            <button
              key={project.slug}
              ref={(node) => { tabRefs.current[project.slug] = node; }}
              type="button"
              id={project.slug}
              role="tab"
              aria-selected={selected}
              aria-controls={`project-panel-${project.slug}`}
              aria-label={`Project ${number}, ${project.title}`}
              tabIndex={selected ? 0 : -1}
              className={`project-stack-tab project-stack-tab-${index + 1}${selected ? " is-selected" : ""}`}
              onClick={() => selectProject(project.slug)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="project-stack-tab-number">PROJECT {number}</span>
              <span className="project-stack-tab-name">{project.title}</span>
            </button>
          );
        })}
      </div>

      <div className="project-stack-stage">
        <article
          ref={panelRef}
          id={`project-panel-${activeProject.slug}`}
          className="project-stack-sheet project-stack-sheet-active"
          role="tabpanel"
          aria-labelledby={activeProject.slug}
          tabIndex={-1}
          data-active="true"
          data-project-slug={activeProject.slug}
          style={{ "--project-accent": `var(--accent-${activeIndex + 1})` } as CSSProperties}
        >
          <div className="project-stack-panel-meta">
            <span className="annotation">PROJECT {projectNumber(projects, activeProject.slug)} / SELECTED WORK</span>
            {liveLink ? <span className="status-stamp"><span className="status-dot" aria-hidden="true" /> Live site verified</span> : <span className="annotation">Live link pending</span>}
          </div>
          <div className="project-stack-panel-body">
            <div className="project-stack-copy">
              <p className="annotation">selected work / {projectNumber(projects, activeProject.slug)}</p>
              <h3>{activeProject.title}</h3>
              {activeProject.oneLiner ? <p className="project-stack-tagline">{activeProject.oneLiner}</p> : <p className="project-pending">Project details are being verified.</p>}
              <p className="project-stack-note">A live interface preview, with the longer evidence record still being assembled.</p>
              {liveLink ? (
                <a className="button button-primary project-stack-link" href={liveLink.href} target="_blank" rel="noopener noreferrer">
                  View project <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <p className="pending-note"><ExternalLink size={14} aria-hidden="true" /> Live link is being verified.</p>
              )}
            </div>
            {activeProject.featuredVisual?.verification === "verified" ? (
              <figure className="project-stack-visual">
                <div className="project-stack-visual-frame">
                  <img
                    src={activeProject.featuredVisual.src}
                    alt={activeProject.featuredVisual.alt}
                    width={activeProject.featuredVisual.width}
                    height={activeProject.featuredVisual.height}
                    style={{ objectPosition: activeProject.featuredVisual.focalPosition ?? "top center" }}
                    loading="eager"
                    decoding="async"
                  />
                  {award ? <ProjectAwardRibbon projectTitle={activeProject.title} award={award} /> : null}
                </div>
                <figcaption className="annotation">website preview / {activeProject.title}</figcaption>
              </figure>
            ) : (
              <div className="project-stack-visual project-stack-visual-fallback" aria-label="Project screenshot being verified">
                <span className="annotation">screenshot being verified</span>
              </div>
            )}
          </div>
        </article>

        {orderedProjects.slice(1).map((project, depth) => {
          const projectIndex = projects.findIndex((item) => item.slug === project.slug);
          return (
            <div
              key={project.slug}
              className={`project-stack-sheet project-stack-sheet-back project-stack-sheet-back-${depth + 1}`}
              aria-hidden="true"
              data-stack-depth={depth + 1}
              style={{ "--project-accent": `var(--accent-${projectIndex + 1})`, "--stack-depth": depth + 1 } as CSSProperties}
            >
              <span>PROJECT {projectNumber(projects, project.slug)}</span>
              <strong>{project.title}</strong>
              <span>SELECT TO BRING FORWARD</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
