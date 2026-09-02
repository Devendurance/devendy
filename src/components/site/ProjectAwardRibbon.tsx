import { ArrowUpRight } from "lucide-react";
import type { ProjectAward } from "@/content/types";

type ProjectAwardRibbonProps = {
  projectTitle: string;
  award: ProjectAward;
};

export function ProjectAwardRibbon({ projectTitle, award }: ProjectAwardRibbonProps) {
  return (
    <a
      className="project-award-ribbon"
      href={award.proofUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${award.label}, view proof for ${projectTitle}`}
    >
      <span className="project-award-ribbon-label" aria-hidden="true">{award.label}</span>
      <span className="project-award-ribbon-proof" aria-hidden="true">View proof</span>
      <ArrowUpRight className="project-award-ribbon-icon" size={13} aria-hidden="true" />
    </a>
  );
}
