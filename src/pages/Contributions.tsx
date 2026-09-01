import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { EditorialFrame } from "@/components/site/EditorialFrame";
import { SectionHeading } from "@/components/site/SectionHeading";
import { contributions } from "@/lib/content";

export default function Contributions() {
  return <div className="page-stack page-stack-tight"><EditorialFrame label="CONTRIBUTIONS" annotation="a separate public record"><SectionHeading eyebrow="contribution archive / 01" title="Useful work upstream." intro="This archive will hold the things that help a developer move: PRs, SDK work, starter kits, tutorials, research, talks, docs, and DX fixes." />{contributions.length === 0 ? <div className="empty-state large-empty"><p className="empty-state-title">Nothing published here yet.</p><p>The structure is ready; entries will appear when each contribution has a public artifact and a source.</p><Link className="button button-secondary" to="/contact">Share a collaboration <ArrowUpRight size={16} aria-hidden="true" /></Link></div> : <div className="contribution-list">{contributions.map((item) => <article key={item.slug}><p className="annotation">{item.type} · {item.year}</p><h2>{item.title}</h2><p>{item.summary}</p></article>)}</div>}</EditorialFrame></div>;
}
