import { contributions } from "@/content/contributions";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";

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

export const getPublishedProjectBySlug = (slug: string) => {
  const project = getProjectBySlug(slug);
  return project?.publication === "published" ? project : undefined;
};
