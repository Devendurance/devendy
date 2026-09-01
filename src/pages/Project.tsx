import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EditorialFrame } from "@/components/site/EditorialFrame";
import { getPublishedProjectBySlug } from "@/lib/content";

export default function Project() {
  const { slug = "" } = useParams();
  const project = getPublishedProjectBySlug(slug);
  if (!project) return <div className="page-stack page-stack-tight"><EditorialFrame label="CASE STUDY" annotation="not published"><div className="not-found-inner"><p className="annotation">the receipt is not ready yet</p><h1>This case study is still being verified.</h1><p>The project may be listed in the archive, but there is not enough public evidence to publish its story yet.</p><Link className="button button-primary" to="/work">Return to the work archive <ArrowUpRight size={16} aria-hidden="true" /></Link></div></EditorialFrame></div>;
  const sections = project.caseStudy ? Object.entries(project.caseStudy).filter(([, section]) => section) : [];
  return <div className="page-stack page-stack-tight"><EditorialFrame label="CASE STUDY" annotation={project.verification.note ?? "evidence-led project record"} aside={<span className="status-stamp"><CheckCircle2 size={14} aria-hidden="true" /> Published</span>}><div className="case-study-head"><Link className="back-link" to="/work"><ArrowLeft size={15} aria-hidden="true" /> All work</Link><h1>{project.title}</h1>{project.oneLiner && <p>{project.oneLiner}</p>}</div><div className="case-study-sections">{sections.map(([key, section]) => section && <section key={key} className="case-study-section"><p className="annotation">{section.annotation ?? key.replace(/([A-Z])/g, " $1").toUpperCase()}</p><h2>{section.title}</h2><p>{section.body}</p></section>)}</div><div className="case-study-links">{project.links.map((link) => <a className="text-link" key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={15} aria-hidden="true" /></a>)}</div></EditorialFrame></div>;
}
