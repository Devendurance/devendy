import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { ContributionType } from "@/content/types";
import { EditorialFrame } from "@/components/site/EditorialFrame";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ContributionCard } from "@/components/site/ContributionCard";
import { getPublishedContributions } from "@/lib/content";

type ContributionFilter = ContributionType | "all";

const contributionFilters: { value: ContributionFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "tutorial", label: "Tutorials" },
  { value: "review", label: "Reviews" },
  { value: "build-log", label: "Build logs" },
  { value: "game", label: "Games" },
  { value: "ai-generation", label: "AI generations" },
  { value: "oss", label: "Open source" },
];

export default function Contributions() {
  const contributionList = getPublishedContributions();
  const [activeFilter, setActiveFilter] = useState<ContributionFilter>("all");
  const countFor = (filter: ContributionFilter) =>
    filter === "all"
      ? contributionList.length
      : contributionList.filter((contribution) => contribution.type === filter).length;
  const availableFilters = contributionFilters.filter((filter) => countFor(filter.value) > 0);
  const visibleContributions =
    activeFilter === "all"
      ? contributionList
      : contributionList.filter((contribution) => contribution.type === activeFilter);

  return (
    <div className="page-stack page-stack-tight">
      <EditorialFrame label="CONTRIBUTIONS" annotation="a separate public record">
        <SectionHeading
          eyebrow="contribution archive / 01"
          title="Useful work upstream."
          intro="Guides, reviews, build logs, AI generations, games and open-source contributions made while learning the tooling. Every entry opens a captured preview, and the games add an interactive embed where the host allows it."
        />
        <div className="archive-intro">
          <span>{contributionList.length} contributions listed</span>
          <span className="annotation">a public post or a playable build behind each card</span>
        </div>
        <div className="contribution-filters" role="group" aria-label="Filter contributions by category">
          {availableFilters.map((filter) => {
            const selected = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                className={`contribution-filter${selected ? " is-active" : ""}`}
                aria-pressed={selected}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}{" "}
                <span className="contribution-filter-count">{countFor(filter.value)}</span>
              </button>
            );
          })}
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
            {visibleContributions.map((contribution) => (
              <ContributionCard
                key={contribution.slug}
                contribution={contribution}
                index={contributionList.indexOf(contribution)}
              />
            ))}
          </div>
        )}
      </EditorialFrame>
      <div className="back-row">
        <Link className="text-link" to="/">
          Back to the home page <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
