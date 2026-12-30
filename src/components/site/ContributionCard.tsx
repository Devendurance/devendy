import { ArrowUpRight, Frame } from "lucide-react";
import type { Contribution } from "@/content/types";
import {
  getContributionEmbed,
  getContributionPreviewKind,
  getContributionVisual,
  getVerifiedContributionLinks,
} from "@/lib/content";
import { ContributionPreviewDialog } from "@/components/site/ContributionPreviewDialog";

type ContributionCardProps = {
  contribution: Contribution;
  index: number;
};

const contributionLabels: Record<Contribution["type"], string> = {
  tutorial: "TUTORIAL",
  review: "REVIEW",
  "build-log": "BUILD LOG",
  game: "GAME",
  "ai-generation": "AI GENERATION",
  oss: "OPEN SOURCE",
};

export function ContributionCard({ contribution, index }: ContributionCardProps) {
  const visual = getContributionVisual(contribution);
  const embed = getContributionEmbed(contribution);
  const previewKind = getContributionPreviewKind(contribution);
  const links = getVerifiedContributionLinks(contribution);
  const number = String(index + 1).padStart(2, "0");
  const previewLabel = { embed: "WIDGET", "post-media": "MEDIA", "page-capture": "CAPTURE" }[previewKind];
  const captionLabel = previewKind === "post-media" ? "source media" : "field capture";

  return (
    <article className="project-card project-showcase-card contribution-card" data-contribution-slug={contribution.slug}>
      <div className="project-card-topline">
        <span className="project-index">CONTRIBUTION {number}</span>
        <span className="project-state">
          {contributionLabels[contribution.type]} · {contribution.year}
        </span>
      </div>

      {visual ? (
        <figure className="project-gallery" aria-label={`${contribution.title} preview`}>
          <div className="project-preview-bar" aria-hidden="true">
            <span className="project-preview-bar-label">WEB PREVIEW / {contribution.title}</span>
            <span>{previewLabel}</span>
          </div>
          <div className="project-gallery-frame">
            <ContributionPreviewDialog contribution={contribution} index={index}>
              <button type="button" className="project-gallery-trigger" aria-label={`Open ${contribution.title} preview`}>
                <img
                  src={visual.src}
                  alt={visual.alt}
                  width={visual.width}
                  height={visual.height}
                  style={{ objectPosition: visual.focalPosition ?? "top center" }}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </ContributionPreviewDialog>
          </div>
          <figcaption className="annotation">{captionLabel} / {contribution.title}</figcaption>
        </figure>
      ) : (
        <div className="project-gallery project-gallery-fallback" role="img" aria-label={`${contribution.title} preview being prepared`}>
          <span className="annotation">Preview being prepared</span>
        </div>
      )}

      <div className="project-card-content">
        <div className="project-card-heading">
          <h3>{contribution.title}</h3>
          <p className="project-card-summary">{contribution.summary}</p>
          {contribution.stack.length > 0 ? (
            <div className="project-card-tags" aria-label={`${contribution.title} tools`}>
              {contribution.stack.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          ) : null}
        </div>
        <div className="project-card-footer">
          <div className="project-card-actions">
            {links.map((link, linkIndex) => (
              <a
                key={link.href}
                className={`button ${linkIndex === 0 && link.kind === "game" ? "button-primary" : "button-secondary"}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
          {embed ? (
            <span className="verified-note">
              <Frame size={14} aria-hidden="true" /> Interactive embed inside
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
