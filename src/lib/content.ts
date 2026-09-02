import { contributions } from "@/content/contributions";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import type { ProjectImageAsset, ProjectVisual } from "@/content/types";

export { contributions, experience, projects };

export const getPublicProjects = () => projects.filter((project) => project.publication !== "draft");

export const getFeaturedProjects = () =>
  getPublicProjects()
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER));

export const getProjectBySlug = (slug: string) =>
  getPublicProjects().find((project) => project.slug === slug);

export const getVerifiedLiveLink = (project: (typeof projects)[number]) =>
  project.links.find(
    (link) => link.kind === "live" && link.verification === "verified" && /^https:\/\//i.test(link.href),
  );

export const getVerifiedHackathonWinner = (project: (typeof projects)[number]) =>
  project.awards.find(
    (award) => award.kind === "hackathon-winner" && award.verification === "verified" && /^https:\/\//i.test(award.proofUrl),
  );

export const getArchiveVisuals = (project: (typeof projects)[number]) => {
  const visuals = project.archiveVisuals?.length ? project.archiveVisuals : project.featuredVisual ? [project.featuredVisual] : [];
  return visuals.filter((visual) => visual.verification === "verified");
};

export const getProjectPreviewVisual = (visual: ProjectVisual): ProjectImageAsset =>
  visual.fullPage?.verification === "verified" ? visual.fullPage : visual;

export const isVerifiedProjectField = (
  project: (typeof projects)[number],
  field: "oneLiner" | "summary" | "domains" | "stack" | "featuredVisual" | "archiveVisuals",
) => project.verification.fields?.[field] === "verified";

export const getPublishedProjectBySlug = (slug: string) => {
  const project = getProjectBySlug(slug);
  return project?.publication === "published" ? project : undefined;
};
