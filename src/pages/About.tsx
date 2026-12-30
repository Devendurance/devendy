import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { EditorialFrame } from "@/components/site/EditorialFrame";

export default function About() {
  return (
    <div className="page-stack page-stack-tight">
      <EditorialFrame annotation="ABOUT / CREATIVE ENGINEERING">
        <div className="about-layout">
          <div>
            <p className="annotation">THE SHORT VERSION</p>
            <h1>I build with new tools until they become something people can see, use, or learn from.</h1>
          </div>
          <div className="about-copy">
            <p>I am Endy, a creative engineer working with emerging AI and creative APIs. My work moves through image, video, audio, agent, and MCP tools, then lands as prototypes, games, demos, breakdowns, and guides.</p>
            <p>The creative surface is the entry point, not the whole story. Underneath it is engineering work across AI infrastructure, Web3, RWA, DeFi, and fintech. That depth matters because a compelling demo still has to survive APIs, state, failure modes, deployment, and the constraints of the tools available.</p>
            <p>DevRel is how the work travels. I publish guides, reviews, build logs, AI generations, open-source contributions, and game experiments so another developer can see what happened, where it broke, and what to try next. I am building toward creative engineering and creative technology roles inside AI media or AI infrastructure labs.</p>
            <div className="about-actions">
              <Link className="button button-primary" to="/work">See the work <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link className="button button-secondary" to="/contributions">Browse contributions <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link className="button button-secondary" to="/contact">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </EditorialFrame>
      <EditorialFrame label="METHOD" annotation="three notes from the notebook">
        <div className="method-grid">
          <article><span>01</span><h2>Start with a real artifact.</h2><p>A prototype, game, demo, or tool gives the question somewhere to land. I learn faster when the work can be opened, tested, and argued with.</p></article>
          <article><span>02</span><h2>Stay close to the sharp edge.</h2><p>I keep the failure visible: model limits, broken integrations, awkward flows, packaging problems, and the gap between a promising demo and a usable system.</p></article>
          <article><span>03</span><h2>Teach from what happened.</h2><p>A guide or breakdown should leave someone with a clearer next move, not just a polished result. I share the mechanism, the tradeoffs, and the parts that did not cooperate.</p></article>
        </div>
      </EditorialFrame>
    </div>
  );
}
