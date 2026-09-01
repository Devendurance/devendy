import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { EditorialFrame } from "@/components/site/EditorialFrame";
import { ProjectCard } from "@/components/site/ProjectCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { getPublicProjects } from "@/lib/content";

export default function Work() {
  const projectList = getPublicProjects();
  return <div className="page-stack page-stack-tight"><EditorialFrame label="WORK ARCHIVE" annotation="the complete public list"><SectionHeading eyebrow="project index / 01" title="Products, websites & hackathon builds" intro="Every confirmed project stays visible here. Case studies open when the evidence is ready; names never carry claims they cannot support." /><div className="archive-intro"><span>{projectList.length} projects listed</span><span className="annotation">featured work is editorial, not a quality score</span></div><div className="project-grid archive-grid">{projectList.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} featured={project.featured} />)}</div></EditorialFrame><div className="back-row"><Link className="text-link" to="/">Back to the field notes <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>;
}
