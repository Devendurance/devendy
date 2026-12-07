import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { EditorialFrame } from "@/components/site/EditorialFrame";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ContributionCard } from "@/components/site/ContributionCard";
import { getPublishedContributions } from "@/lib/content";

export default function Contributions() {
  const contributionList = getPublishedContributions();

  return (
    <div className="page-stack page-stack-tight">
      <EditorialFrame label="CONTRIBUTIONS" annotation="a separate public record">
        <SectionHeading
          eyebrow="contribution archive / 01"
          title="Useful work upstream."
          intro="Guides, reviews, build logs and games made while learning the tooling. Every entry opens a captured page, and the games add an interactive embed where the host allows it."
        />
        <div className="archive-intro">
          <span>{contributionList.length} contributions listed</span>
          <span className="annotation">a public post or a playable build behind each card</span>
        </div>
        {contributionList.length === 0 ? (
          <div className="empty-state large-empty">
            <p className="empty-state-title">Nothing published here yet.</p>
            <p>The structure is ready; entries will appear when each contribution has a public artifact and a source.</p>
            <Link className="button button-secondary" to="/contact">
              Share a collaboration <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="project-grid archive-grid contribution-grid">
            {contributionList.map((contribution, index) => (
              <ContributionCard key={contribution.slug} contribution={contribution} index={index} />
            ))}
          </div>
        )}
      </EditorialFrame>
      <div className="back-row">
        <Link className="text-link" to="/">
          Back to the field notes <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
