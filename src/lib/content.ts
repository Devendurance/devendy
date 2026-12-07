import { contributions } from "@/content/contributions";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import type { Contribution, ContributionPreviewKind, ProjectImageAsset, ProjectVisual } from "@/content/types";

export type { ContributionPreviewKind };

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

export const getPublishedContributions = () =>
  contributions.filter((contribution) => contribution.status === "published" && contribution.verification === "verified");

export const getContributionHighlights = (limit = 3) => getPublishedContributions().slice(0, limit);

export const getVerifiedContributionLinks = (contribution: Contribution) =>
  contribution.links.filter((link) => link.verification === "verified" && /^https:\/\//i.test(link.href));

export const getContributionVisual = (contribution: Contribution) =>
  contribution.visual?.verification === "verified" ? contribution.visual : undefined;

export const getContributionPreviewVisual = (contribution: Contribution) => {
  const visual = getContributionVisual(contribution);
  return visual ? getProjectPreviewVisual(visual) : undefined;
};

export const getContributionEmbed = (contribution: Contribution) =>
  contribution.embed?.verification === "verified" && /^https:\/\//i.test(contribution.embed.src) ? contribution.embed : undefined;

export const getContributionPreviewKind = (contribution: Contribution): ContributionPreviewKind => {
  if (contribution.previewKind) return contribution.previewKind;
  if (getContributionEmbed(contribution)) return "embed";
  const linksToX = contribution.links.some(
    (link) => link.verification === "verified" && /^https:\/\/(?:www\.)?(?:x|twitter)\.com\//i.test(link.href),
  );
  return linksToX ? "post-media" : "page-capture";
};
