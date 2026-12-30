import { useEffect, useRef } from "react";
import { ArrowUpRight, Blocks, GitBranch, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { EditorialFrame } from "@/components/site/EditorialFrame";
import { FeaturedProjectStack } from "@/components/site/FeaturedProjectStack";
import { SectionHeading } from "@/components/site/SectionHeading";
import { experience, contributions, getContributionHighlights, getContributionVisual, getFeaturedProjects, getPublicProjects, getVerifiedContributionLinks } from "@/lib/content";

const contributionTypeLabels = {
  tutorial: "TUTORIAL",
  review: "REVIEW",
  "build-log": "BUILD LOG",
  game: "GAME",
  "ai-generation": "AI GENERATION",
  oss: "OPEN SOURCE",
} as const;

export default function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const featured = getFeaturedProjects();
  const listedProjects = getPublicProjects().length;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-copy > *", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power2.out" });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="page-stack">
      <section className="hero-section" ref={heroRef} aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="annotation">CREATIVE ENGINEER / CREATIVE TECHNOLOGIST</p>
          <div className="hero-name" aria-label="Endy">ENDY</div>
          <div className="hero-focus-rail" aria-label="Focus areas"><span>AI + CREATIVE APIS</span><span>GAMES + INTERACTIVE PROTOTYPES</span><span>DEMO FILMS + BREAKDOWNS</span><span>AI INFRASTRUCTURE + DEVELOPER TOOLS</span></div>
          <h1 id="hero-title">I build with emerging AI and creative APIs, from media experiments to systems people can inspect.</h1>
          <p className="hero-subcopy">I build prototypes, games, demos, and guides with image, video, audio, agent, and MCP tools. The surface can be playful, but the work underneath is engineering.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/work">See the work <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <EditorialFrame label="SELECTED WORK" annotation={`${listedProjects} LISTED PROJECTS / ${featured.length} FEATURED`}>
        <SectionHeading title="Creative work with an engineering spine." intro={`The work ranges from payment flows and market interfaces to AI agents, games, and interactive prototypes. Five projects are featured here, with ${listedProjects} listed projects in the archive. These are project entries, not full case studies.`} />
        <FeaturedProjectStack projects={featured} />
        <div className="section-cta-row">
          <Link className="button button-secondary" to="/work">View all work <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </EditorialFrame>

      <section className="split-section" id="operating-principle">
        <EditorialFrame label="OPERATING PRINCIPLE" className="principle-frame">
          <div className="principle-layout">
            <div><p className="annotation">ship note / 01</p><h2>Build the thing. Find the edge. Show the path.</h2></div>
            <div className="principle-copy"><p>I work close to emerging tools, using the model, API, engine, or agent until the promise meets a real constraint. Then I keep the useful part: a prototype, a demo, a guide, or a clearer way in. I use the tools at hand, ship what I can inspect, and teach from what actually happened.</p><div className="principle-signals"><span><Blocks size={16} aria-hidden="true" /> BUILD THE PROOF</span><span><GitBranch size={16} aria-hidden="true" /> KEEP THE EDGE VISIBLE</span><span><ShieldCheck size={16} aria-hidden="true" /> LEAVE A CLEARER PATH</span></div></div>
          </div>
        </EditorialFrame>

        <EditorialFrame label="CONTRIBUTIONS" className={contributions.length === 0 ? "empty-frame" : undefined}>
          <SectionHeading title="The build is only half the work." intro={`The other half is making the path usable for someone else. This archive includes ${contributions.length} contributions: an upstream TelePi v0.5.0 contribution, guides, reviews, build logs, AI generations, and games that show what happened when a tool met a real task.`} />
          {contributions.length === 0 ? <div className="empty-state"><p className="empty-state-title">The contribution log is being assembled.</p><Link className="text-link" to="/contributions">Browse contributions <ArrowUpRight size={15} aria-hidden="true" /></Link></div> : (
            <>
              <div className="contribution-strip">
                {getContributionHighlights(3).map((contribution) => {
                  const visual = getContributionVisual(contribution);
                  const [primaryLink] = getVerifiedContributionLinks(contribution);
                  return (
                    <article key={contribution.slug} className="contribution-strip-item">
                      {visual ? <img src={visual.src} alt="" aria-hidden="true" width={visual.width} height={visual.height} loading="lazy" decoding="async" /> : null}
                      <div>
                        <p className="annotation">{contributionTypeLabels[contribution.type]} · {contribution.year}</p>
                        <h3>{contribution.title}</h3>
                        <p>{contribution.summary}</p>
                        {primaryLink ? <a className="text-link" href={primaryLink.href} target="_blank" rel="noopener noreferrer">{primaryLink.label} <ArrowUpRight size={14} aria-hidden="true" /></a> : null}
                      </div>
                    </article>
                  );
                })}
              </div>
              <div className="section-cta-row">
                <Link className="button button-secondary" to="/contributions">Browse contributions <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <span className="annotation">guides, reviews, build logs and games</span>
              </div>
            </>
          )}
        </EditorialFrame>
      </section>

      {experience.length > 0 && <EditorialFrame label="SUPPORTING EXPERIENCE" annotation="verified relationships only"><div className="experience-list">{experience.filter((item) => item.published && item.verification !== "unverified").map((item) => <div key={`${item.organization}-${item.title}`} className="experience-row"><div><h3>{item.title}</h3><p>{item.organization} · {item.relationship}</p></div><span>{item.dates}</span></div>)}</div></EditorialFrame>}

      <EditorialFrame label="CONTACT" annotation="open to technical collaboration" className="contact-invite"><div className="contact-invite-layout"><div><h2>Building something worth showing?</h2></div><div><p>If you are working on AI media, AI infrastructure, creative APIs, agents, or developer tools, send me the problem, the prototype, or the sharp edge. I am interested in roles and collaborations where I can build close to the technology and help more developers understand what it can do.</p><Link className="button button-primary" to="/contact">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></EditorialFrame>
    </div>
  );
}
