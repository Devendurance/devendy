import { useEffect, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, FileQuestion } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "@/content/types";
import { getArchiveVisuals, getVerifiedHackathonWinner, getVerifiedLiveLink, isVerifiedProjectField } from "@/lib/content";
import { ProjectPreviewDialog } from "@/components/site/ProjectPreviewDialog";
import { ProjectAwardRibbon } from "@/components/site/ProjectAwardRibbon";

type ProjectCardProps = {
  project: Project;
  index: number;
  featured?: boolean;
};

const projectStatus = (project: Project, hasVisual: boolean, hasLiveLink: boolean) => {
  if (project.publication === "published") return "CASE STUDY PUBLISHED";
  if (hasLiveLink) return "LIVE SITE VERIFIED";
  if (hasVisual) return "IN VERIFICATION";
  return "VISUAL PENDING";
};

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const visuals = getArchiveVisuals(project);
  const liveLink = getVerifiedLiveLink(project);
  const award = getVerifiedHackathonWinner(project);
  const [activeVisualIndex, setActiveVisualIndex] = useState(0);
  const number = String(index + 1).padStart(2, "0");
  const hasVerifiedSummary = isVerifiedProjectField(project, "summary") && Boolean(project.summary);
  const hasVerifiedDomains = isVerifiedProjectField(project, "domains") && project.domains.length > 0;
  const hasVerifiedStack = isVerifiedProjectField(project, "stack") && project.stack.length > 0;
  const tags = [...(hasVerifiedDomains ? project.domains : []), ...(hasVerifiedStack ? project.stack : [])];
  const galleryId = `project-gallery-${project.slug}`;

  useEffect(() => {
    setActiveVisualIndex(0);
  }, [project.slug]);

  const selectVisual = (nextIndex: number) => {
    if (visuals.length === 0) return;
    setActiveVisualIndex((nextIndex + visuals.length) % visuals.length);
  };

  const handleGalleryKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (visuals.length < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectVisual(activeVisualIndex + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectVisual(activeVisualIndex - 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      selectVisual(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      selectVisual(visuals.length - 1);
    }
  };

  return (
    <article className={`project-card project-showcase-card ${featured ? "project-card-featured" : ""}`} data-project-slug={project.slug}>
      <div className="project-card-topline">
        <span className="project-index">PROJECT {number}</span>
        <span className="project-state">{projectStatus(project, visuals.length > 0, Boolean(liveLink))}</span>
      </div>

      {visuals.length > 0 ? (
        <figure className="project-gallery" id={galleryId} aria-label={`${project.title} screenshot gallery`} onKeyDown={handleGalleryKeyDown}>
          <div className="project-preview-bar" aria-hidden="true">
            <span className="project-preview-bar-label">SCREENSHOT / {project.title}</span>
            <span>{String(activeVisualIndex + 1).padStart(2, "0")} / {String(visuals.length).padStart(2, "0")}</span>
          </div>
          <div className="project-gallery-frame">
            <ProjectPreviewDialog project={project} index={index} visuals={visuals} activeVisualIndex={activeVisualIndex} onSelectVisual={setActiveVisualIndex}>
              <button type="button" className="project-gallery-trigger" aria-label={`Open ${project.title} screenshot preview`}>
                <img
                  src={visuals[activeVisualIndex].src}
                  alt={visuals[activeVisualIndex].alt}
                  width={visuals[activeVisualIndex].width}
                  height={visuals[activeVisualIndex].height}
                  style={{ objectPosition: visuals[activeVisualIndex].focalPosition ?? "top center" }}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </ProjectPreviewDialog>
            {award ? <ProjectAwardRibbon projectTitle={project.title} award={award} /> : null}
            {visuals.length > 1 ? (
              <div className="project-gallery-controls" aria-label={`${project.title} screenshot controls`}>
                <button type="button" className="project-gallery-control" aria-label={`Previous ${project.title} screenshot`} aria-controls={galleryId} onClick={() => selectVisual(activeVisualIndex - 1)}>
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button type="button" className="project-gallery-control" aria-label={`Next ${project.title} screenshot`} aria-controls={galleryId} onClick={() => selectVisual(activeVisualIndex + 1)}>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
          <figcaption className="annotation">field capture / {project.title}</figcaption>
        </figure>
      ) : (
        <div className="project-gallery project-gallery-fallback" role="img" aria-label={`${project.title} visual being prepared`}>
          <span className="annotation">Visual being prepared</span>
        </div>
      )}

      <div className="project-card-content">
        <div className="project-card-heading">
          <h3>{project.title}</h3>
          {isVerifiedProjectField(project, "oneLiner") && project.oneLiner ? <p className="project-card-one-liner">{project.oneLiner}</p> : <p className="project-pending">Project details are being verified.</p>}
          {hasVerifiedSummary ? <p className="project-card-summary">{project.summary}</p> : null}
          {tags.length > 0 ? <div className="project-card-tags" aria-label={`${project.title} verified tags`}>{tags.map((tag) => <span key={tag}>{tag}</span>)}</div> : null}
        </div>
        <div className="project-card-footer">
          <div className="project-card-actions">
            {liveLink ? <a className="button button-primary" href={liveLink.href} target="_blank" rel="noopener noreferrer">View live project <ArrowUpRight size={15} aria-hidden="true" /></a> : null}
            {project.publication === "published" ? <Link className="button button-secondary" to={`/work/${project.slug}`}>Read case study <ArrowUpRight size={15} aria-hidden="true" /></Link> : null}
          </div>
          {!liveLink && project.publication !== "published" ? <span className="pending-note"><FileQuestion size={14} aria-hidden="true" /> Details are being prepared</span> : null}
          {liveLink && project.publication !== "published" ? <span className="verified-note"><ExternalLink size={14} aria-hidden="true" /> Verified live site</span> : null}
        </div>
      </div>
    </article>
  );
}
