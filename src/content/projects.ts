import type { Project } from "./types";
import nostosHome from "@/assets/projects/nostos-home.png";
import omnisRouterHome from "@/assets/projects/omnis-router-home.png";
import signalCityHome from "@/assets/projects/signal-city-home.png";
import providusHome from "@/assets/projects/providus-home.png";
import metronHome from "@/assets/projects/metron-home.png";
import fullroarHome from "@/assets/projects/fullroar-home.png";
import vindexHome from "@/assets/projects/vindex-home.png";
import sigillumHome from "@/assets/projects/sigillum-home.png";
import januslabsHome from "@/assets/projects/januslabs-home.png";
import vawchHome from "@/assets/projects/vawch-home.png";
import solynHome from "@/assets/projects/solyn-home.png";
import pluvioHome from "@/assets/projects/pluvio-home.png";
import terraveinHome from "@/assets/projects/terravein-home.png";
import steadyHome from "@/assets/projects/steady-home.png";
import anghkooeyHome from "@/assets/projects/anghkooey-home.png";
import reflexHome from "@/assets/projects/reflex-home.png";
import sorcerersCard from "@/assets/contributions/league-of-sorcerers-card.webp";
import chogCard from "@/assets/contributions/chog-royale-card.webp";
import minervaCard from "@/assets/contributions/minerva-empire-card.webp";
import nostosFullPage from "@/assets/projects/previews/nostos-full-page.webp";
import omnisRouterFullPage from "@/assets/projects/previews/omnis-router-full-page.webp";
import signalCityFullPage from "@/assets/projects/previews/signal-city-full-page.webp";
import providusFullPage from "@/assets/projects/previews/providus-full-page.webp";
import metronFullPage from "@/assets/projects/previews/metron-full-page.webp";
import vindexFullPage from "@/assets/projects/previews/vindex-full-page.webp";
import sigillumFullPage from "@/assets/projects/previews/sigillum-full-page.webp";
import januslabsFullPage from "@/assets/projects/previews/januslabs-full-page.webp";
import vawchFullPage from "@/assets/projects/previews/vawch-full-page.webp";
import solynFullPage from "@/assets/projects/previews/solyn-full-page.webp";
import pluvioFullPage from "@/assets/projects/previews/pluvio-full-page.webp";
import terraveinFullPage from "@/assets/projects/previews/terravein-full-page.webp";
import steadyFullPage from "@/assets/projects/previews/steady-full-page.webp";
import anghkooeyFullPage from "@/assets/projects/previews/anghkooey-full-page.webp";
import reflexFullPage from "@/assets/projects/previews/reflex-full-page.webp";
import sorcerersFullPage from "@/assets/contributions/previews/league-of-sorcerers-full-page.webp";
import minervaFullPage from "@/assets/contributions/previews/minerva-empire-full-page.webp";

type ProjectSeed = {
  title?: string;
  featured?: true;
  featuredOrder?: number;
  oneLiner: string;
  image: string;
  imageAlt?: string;
  archiveAlt?: string;
  width: number;
  height: number;
  liveUrl?: string;
  fullPage?: { image: string; alt: string; width: number; height: number };
  awards?: Project["awards"];
};

const listed = (title: string, featured = false, featuredOrder?: number, seed?: ProjectSeed): Project => {
  const visual = seed ? {
    src: seed.image,
    alt: seed.archiveAlt ?? seed.imageAlt ?? "",
    width: seed.width,
    height: seed.height,
    focalPosition: "top center",
    verification: "verified" as const,
    ...(seed.fullPage ? {
      fullPage: {
        src: seed.fullPage.image,
        alt: seed.fullPage.alt,
        width: seed.fullPage.width,
        height: seed.fullPage.height,
        verification: "verified" as const,
      },
    } : {}),
  } : undefined;

  return {
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title,
    featured,
    featuredOrder,
    publication: "listed",
    oneLiner: seed?.oneLiner,
    domains: [],
    ecosystems: [],
    stack: [],
    evidence: [],
    featuredVisual: featured ? visual : undefined,
    archiveVisuals: !featured && visual ? [visual] : undefined,
    links: seed?.liveUrl ? [{ label: "View project", href: seed.liveUrl, kind: "live", verification: "verified" }] : [],
    metrics: [],
    awards: seed?.awards ?? [],
    verification: {
      overall: "unverified",
      fields: seed ? {
        oneLiner: "verified",
        ...(featured ? { featuredVisual: "verified" as const } : { archiveVisuals: "verified" as const }),
      } : undefined,
    },
  };
};

export const projects: Project[] = [
  listed("Nostos", true, 1, {
    title: "Nostos",
    featured: true,
    featuredOrder: 1,
    oneLiner: "Capital on its way home.",
    image: nostosHome,
    imageAlt: "Nostos website homepage showing capital, vault terms, and redemption interface cards.",
    width: 1919,
    height: 977,
    liveUrl: "https://www.usenostos.xyz/",
    fullPage: { image: nostosFullPage, alt: "Full-page capture of the Nostos website showing vault, redemption, and settlement interface sections.", width: 1440, height: 5500 },
  }),
  listed("League of Sorcerers", true, 2, {
    title: "League of Sorcerers",
    featured: true,
    featuredOrder: 2,
    oneLiner: "An anime-inspired, third-person action RPG built in Unreal Engine 5.8 for the 2026 Epic AI MegaJam.",
    image: sorcerersCard,
    imageAlt: "League of Sorcerers itch.io page showing the game description, feature list and trailer.",
    width: 1280,
    height: 800,
    liveUrl: "https://geniusendy.itch.io/league-of-sorcerers",
    fullPage: { image: sorcerersFullPage, alt: "Full-page capture of the League of Sorcerers itch.io page with the 2026 Epic AI MegaJam banner, description and gameplay screenshots.", width: 1280, height: 2860 },
  }),
  listed("SignalCity", true, 3, {
    title: "SignalCity",
    featured: true,
    featuredOrder: 3,
    oneLiner: "The crypto market, made visible.",
    image: signalCityHome,
    imageAlt: "Signal City website homepage showing a market visualization with district labels and token panels.",
    width: 1919,
    height: 967,
    liveUrl: "https://cmcsignalcity.vercel.app/",
    awards: [{ kind: "hackathon-winner", label: "Hackathon Winner", proofUrl: "https://x.com/geniusendy/status/2079227318409601227?s=20", verification: "verified" }],
    fullPage: { image: signalCityFullPage, alt: "Full-page capture of the SignalCity website showing a crypto market visualization and market panels.", width: 1440, height: 900 },
  }),
  listed("CHog Royale", true, 4, {
    title: "CHog Royale",
    featured: true,
    featuredOrder: 4,
    oneLiner: "A real-time card and tower strategy game with battle decks, commanders, and troops, made with Devin for the Loadout.xyz game jam.",
    image: chogCard,
    imageAlt: "CHog Royale trailer frame showing the card and tower strategy game battlefield.",
    width: 1600,
    height: 900,
    liveUrl: "https://chogroyale.vercel.app/",
  }),
  listed("Minerva Empire", true, 5, {
    title: "Minerva Empire",
    featured: true,
    featuredOrder: 5,
    oneLiner: "A kingdom-builder MMO built for the OpenGame jam.",
    image: minervaCard,
    imageAlt: "Minerva Empire OpenGame page showing the kingdom builder key art and play button.",
    width: 1280,
    height: 800,
    liveUrl: "https://opengame.io/@geniusendy/minerva-empire",
    fullPage: { image: minervaFullPage, alt: "Full-page capture of the Minerva Empire OpenGame page with the playable build, version notes and game details.", width: 1280, height: 1903 },
  }),
  listed("OmnisRouter", false, undefined, {
    title: "OmnisRouter",
    oneLiner: "Cross-chain payments that feel like payments.",
    image: omnisRouterHome,
    archiveAlt: "OmnisRouter website homepage showing a cross-chain payment interface and live transfer status.",
    width: 1901,
    height: 981,
    liveUrl: "https://useomnis.vercel.app/",
    awards: [{ kind: "hackathon-winner", label: "Hackathon Winner", proofUrl: "https://x.com/geniusendy/status/2067828697135009982?s=20", verification: "verified" }],
    fullPage: { image: omnisRouterFullPage, alt: "Full-page capture of the OmnisRouter website showing cross-chain payment flow and transfer status sections.", width: 1440, height: 4474 },
  }),
  listed("Providus", false, undefined, {
    title: "Providus",
    oneLiner: "Know what arrives before you pay.",
    image: providusHome,
    archiveAlt: "Providus website homepage showing a route comparison flow and expected money outcome panel.",
    width: 1905,
    height: 979,
    liveUrl: "https://useprovidus.vercel.app/",
    fullPage: { image: providusFullPage, alt: "Full-page capture of the Providus website showing route intelligence and expected money outcome sections.", width: 1440, height: 2565 },
  }),
  listed("Metron", false, undefined, {
    title: "Metron",
    oneLiner: "Turn API calls into paid work.",
    image: metronHome,
    archiveAlt: "Metron website homepage showing pay-per-request API infrastructure and creator and agent navigation.",
    width: 1901,
    height: 978,
    liveUrl: "https://usemetron.vercel.app/",
    fullPage: { image: metronFullPage, alt: "Full-page capture of the Metron website showing pay-per-request API infrastructure and endpoint sections.", width: 1440, height: 4484 },
  }),
  listed("JanusLabs", false, undefined, {
    oneLiner: "An independent ML-DSA-87 guardian for smart-contract upgrades.",
    image: januslabsHome,
    archiveAlt: "JanusLabs homepage showing the post-quantum upgrade guard headline and protocol navigation.",
    width: 1440,
    height: 900,
    liveUrl: "https://januslabs.vercel.app/",
    fullPage: { image: januslabsFullPage, alt: "Full-page capture of JanusLabs showing the guardian approval flow, attack drill, and protocol sections.", width: 1440, height: 5199 },
  }),
  listed("Vawch", false, undefined, {
    oneLiner: "An invoice is a claim. Vawch makes it proof.",
    image: vawchHome,
    archiveAlt: "Vawch homepage showing the audit-grade accounts payable headline and accounts payable desk preview.",
    width: 1440,
    height: 900,
    liveUrl: "https://tryvawch.vercel.app/",
    fullPage: { image: vawchFullPage, alt: "Full-page capture of Vawch showing the problem, failure cases, workflow, and on-chain proof sections.", width: 1440, height: 5110 },
  }),
  listed("Solyn", false, undefined, {
    oneLiner: "A non-custodial renewal safety net for on-chain commitments.",
    image: solynHome,
    archiveAlt: "Solyn homepage showing the renewal safety net headline and contract evidence.",
    width: 1440,
    height: 900,
    liveUrl: "https://trysolyn.vercel.app/",
    fullPage: { image: solynFullPage, alt: "Full-page capture of Solyn showing the problem, how it works, evidence, security, and testnet sections.", width: 1440, height: 7672 },
  }),
  listed("Pluvio", false, undefined, {
    oneLiner: "Rain can't spoil your market day.",
    image: pluvioHome,
    archiveAlt: "Pluvio homepage showing the Oshodi Market afternoon rain cover offer and vendor demo.",
    width: 1440,
    height: 900,
    liveUrl: "https://usepluvio.vercel.app/",
    fullPage: { image: pluvioFullPage, alt: "Full-page capture of Pluvio showing the vendor desk, how it works, proof, and roadmap sections.", width: 1440, height: 7131 },
  }),
  listed("TERRAVEIN", false, undefined, {
    oneLiner: "Dig deep. Glow brighter.",
    image: terraveinHome,
    archiveAlt: "TERRAVEIN gameplay screenshot showing the day 1 HUD and the opening chop wood tutorial prompt.",
    width: 1440,
    height: 900,
    liveUrl: "https://devendurance.github.io/terra-vein/",
    fullPage: { image: terraveinFullPage, alt: "Full-page capture of the TERRAVEIN gameplay view showing the day 1 HUD and chop wood tutorial prompt.", width: 1440, height: 900 },
  }),
  listed("Steady", false, undefined, {
    oneLiner: "Private payroll with a public runway.",
    image: steadyHome,
    archiveAlt: "Steady homepage showing the private payroll on Tari Ootle headline and public runway.",
    width: 1440,
    height: 900,
    liveUrl: "https://devendurance.github.io/steady/",
    fullPage: { image: steadyFullPage, alt: "Full-page capture of Steady showing the payroll demo, public runway, and mainnet proof sections.", width: 1440, height: 3169 },
  }),
  listed("Anghkooey", false, undefined, {
    oneLiner: "A personal AI concierge that remembers what matters.",
    image: anghkooeyHome,
    archiveAlt: "Anghkooey homepage showing the personal AI concierge headline and start-talking prompt.",
    width: 1440,
    height: 900,
    liveUrl: "https://anghkooey.vercel.app/",
    fullPage: { image: anghkooeyFullPage, alt: "Full-page capture of Anghkooey showing the concierge overview, privacy, and Telegram sections.", width: 1440, height: 8240 },
  }),
  listed("Reflex", false, undefined, {
    oneLiner: "Your trading decisions have a memory.",
    image: reflexHome,
    archiveAlt: "Reflex homepage showing the decision intelligence headline and trade review interface.",
    width: 1440,
    height: 900,
    liveUrl: "https://tryreflex.vercel.app/",
    fullPage: { image: reflexFullPage, alt: "Full-page capture of Reflex showing the how it works, capabilities, and why Reflex sections.", width: 1440, height: 6161 },
  }),
  listed("FullRoar", false, undefined, {
    oneLiner: "Every match at full roar.",
    image: fullroarHome,
    archiveAlt: "FullRoar homepage showing a football match room interface, live score panel, and crowd commentary.",
    width: 1891,
    height: 901,
  }),
  listed("Vindex", false, undefined, {
    oneLiner: "Detect the threat. Execute the escape.",
    image: vindexHome,
    archiveAlt: "Vindex homepage showing a corridor background, threat detection headline, and three-step monitoring flow.",
    width: 1900,
    height: 973,
    liveUrl: "https://usevindex.vercel.app/",
    fullPage: { image: vindexFullPage, alt: "Full-page capture of the Vindex website showing threat detection, escape, and monitoring sections.", width: 1440, height: 3963 },
  }),
  listed("Arete"),
  listed("Sigillum", false, undefined, {
    oneLiner: "Proof before permission.",
    image: sigillumHome,
    archiveAlt: "Sigillum homepage showing a proof-before-permission headline, risk receipt, and payment-required card.",
    width: 1904,
    height: 978,
    liveUrl: "https://usesigillum.vercel.app/",
    fullPage: { image: sigillumFullPage, alt: "Full-page capture of the Sigillum website showing proof-before-permission, risk receipt, and payment-required sections.", width: 1440, height: 7247 },
  }),
];
