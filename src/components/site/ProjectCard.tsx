import { ArrowUpRight, FileQuestion } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "@/content/types";

type ProjectCardProps = {
  project: Project;
  index: number;
  featured?: boolean;
};

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const content = (
    <article className={`project-card ${featured ? "project-card-featured" : ""}`}>
      <div className="project-card-topline">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-state">
          {project.publication === "published" ? "CASE STUDY" : "IN VERIFICATION"}
        </span>
      </div>
      <div className="project-card-body">
        <div className="project-mark" aria-hidden="true">{project.title.slice(0, 1)}</div>
        <div>
          <h3>{project.title}</h3>
          {project.oneLiner ? <p>{project.oneLiner}</p> : <p className="project-pending">Case study being verified.</p>}
        </div>
      </div>
      <div className="project-card-footer">
        {project.publication === "published" ? (
          <span className="text-link">Read the evidence <ArrowUpRight size={15} aria-hidden="true" /></span>
        ) : (
          <span className="pending-note"><FileQuestion size={14} aria-hidden="true" /> Details are being prepared</span>
        )}
      </div>
    </article>
  );

  return project.publication === "published" ? <Link to={`/work/${project.slug}`} className="project-card-link">{content}</Link> : content;
}
