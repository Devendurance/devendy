import { useEffect, useRef } from "react";
import { ArrowUpRight, Blocks, GitBranch, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { EditorialFrame } from "@/components/site/EditorialFrame";
import { FeaturedProjectStack } from "@/components/site/FeaturedProjectStack";
import { SectionHeading } from "@/components/site/SectionHeading";
import { experience, contributions, getContributionHighlights, getContributionVisual, getFeaturedProjects, getVerifiedContributionLinks } from "@/lib/content";

const contributionTypeLabels = {
  tutorial: "TUTORIAL",
  review: "REVIEW",
  "build-log": "BUILD LOG",
  game: "GAME",
  oss: "OPEN SOURCE",
} as const;

export default function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const featured = getFeaturedProjects();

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
          <p className="annotation">field notes by</p>
          <div className="hero-name" aria-label="Endy">ENDY</div>
          <div className="hero-focus-rail" aria-label="Focus areas"><span>AI INFRASTRUCTURE</span><span>AGENTIC SYSTEMS</span><span>DEVELOPER ADOPTION</span></div>
          <h1 id="hero-title">I build with emerging AI infrastructure, and help developers understand what it makes possible.</h1>
          <p className="hero-subcopy">Products, tooling, and clear explanations from learning by building across agentic systems, Web3, RWA, DeFi, and fintech.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/work">See the work <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <EditorialFrame label="SELECTED WORK" annotation="five projects / one editorial cut" aside={<span className="frame-count">{featured.length} / 5 featured</span>}>
        <SectionHeading title="Work that makes the idea concrete." intro="A small, deliberate set of projects I have worked on. The archive keeps the full record of everything I have built." />
        <FeaturedProjectStack projects={featured} />
        <div className="section-cta-row">
          <Link className="button button-secondary" to="/work">View all work <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <span className="annotation">the archive grows as evidence clears</span>
        </div>
      </EditorialFrame>

      <section className="split-section" id="operating-principle">
        <EditorialFrame label="OPERATING PRINCIPLE" className="principle-frame">
          <div className="principle-layout">
            <div><p className="annotation">ship note / 01</p><h2>Build first. Verify what works. Teach from the evidence.</h2></div>
            <div className="principle-copy"><p>I like difficult systems when they become easier to use. I make the thing, trace the sharp edges, document what broke, then share the shortest useful path for the next developer.</p><div className="principle-signals"><span><Blocks size={16} aria-hidden="true" /> Reduce developer friction</span><span><GitBranch size={16} aria-hidden="true" /> Show the system, not the slogan</span><span><ShieldCheck size={16} aria-hidden="true" /> Keep proof close to the claim</span></div></div>
          </div>
        </EditorialFrame>

        <EditorialFrame label="CONTRIBUTIONS" annotation="public work, as it clears" className={contributions.length === 0 ? "empty-frame" : undefined}>
          <SectionHeading title="Contributions are a separate trail." intro="Guides, reviews, build logs and games from learning by building live here." />
          {contributions.length === 0 ? <div className="empty-state"><p className="empty-state-title">The contribution log is being assembled.</p><Link className="text-link" to="/contributions">Open the contribution archive <ArrowUpRight size={15} aria-hidden="true" /></Link></div> : (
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
                <Link className="button button-secondary" to="/contributions">Open the contribution archive <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <span className="annotation">guides, reviews, build logs and games</span>
              </div>
            </>
          )}
        </EditorialFrame>
      </section>

      {experience.length > 0 && <EditorialFrame label="SUPPORTING EXPERIENCE" annotation="verified relationships only"><div className="experience-list">{experience.filter((item) => item.published && item.verification !== "unverified").map((item) => <div key={`${item.organization}-${item.title}`} className="experience-row"><div><h3>{item.title}</h3><p>{item.organization} · {item.relationship}</p></div><span>{item.dates}</span></div>)}</div></EditorialFrame>}

      <EditorialFrame label="CONTACT" annotation="open to technical collaboration" className="contact-invite"><div className="contact-invite-layout"><div><p className="annotation">if the problem is real, send it over</p><h2>Let’s compare notes.</h2></div><div><p>Tell me what you’re building, where the friction is, or what you’re trying to understand.</p><Link className="button button-primary" to="/contact">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></EditorialFrame>
    </div>
  );
}
