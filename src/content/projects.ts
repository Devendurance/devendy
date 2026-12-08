import type { Project } from "./types";
import nostosHome from "@/assets/projects/nostos-home.png";
import omnisRouterHome from "@/assets/projects/omnis-router-home.png";
import signalCityHome from "@/assets/projects/signal-city-home.png";
import providusHome from "@/assets/projects/providus-home.png";
import metronHome from "@/assets/projects/metron-home.png";
import fullroarHome from "@/assets/projects/fullroar-home.png";
import vindexHome from "@/assets/projects/vindex-home.png";
import sigillumHome from "@/assets/projects/sigillum-home.png";
import nostosFullPage from "@/assets/projects/previews/nostos-full-page.webp";
import omnisRouterFullPage from "@/assets/projects/previews/omnis-router-full-page.webp";
import signalCityFullPage from "@/assets/projects/previews/signal-city-full-page.webp";
import providusFullPage from "@/assets/projects/previews/providus-full-page.webp";
import metronFullPage from "@/assets/projects/previews/metron-full-page.webp";
import vindexFullPage from "@/assets/projects/previews/vindex-full-page.webp";
import sigillumFullPage from "@/assets/projects/previews/sigillum-full-page.webp";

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
  listed("OmnisRouter", true, 2, {
    title: "OmnisRouter",
    featured: true,
    featuredOrder: 2,
    oneLiner: "Cross-chain payments that feel like payments.",
    image: omnisRouterHome,
    imageAlt: "OmnisRouter website homepage showing a cross-chain payment interface and live transfer status.",
    width: 1901,
    height: 981,
    liveUrl: "https://useomnis.vercel.app/",
    awards: [{ kind: "hackathon-winner", label: "Hackathon Winner", proofUrl: "https://x.com/geniusendy/status/2067828697135009982?s=20", verification: "verified" }],
    fullPage: { image: omnisRouterFullPage, alt: "Full-page capture of the OmnisRouter website showing cross-chain payment flow and transfer status sections.", width: 1440, height: 4474 },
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
  listed("Providus", true, 4, {
    title: "Providus",
    featured: true,
    featuredOrder: 4,
    oneLiner: "Know what arrives before you pay.",
    image: providusHome,
    imageAlt: "Providus website homepage showing a route comparison flow and expected money outcome panel.",
    width: 1905,
    height: 979,
    liveUrl: "https://useprovidus.vercel.app/",
    fullPage: { image: providusFullPage, alt: "Full-page capture of the Providus website showing route intelligence and expected money outcome sections.", width: 1440, height: 2565 },
  }),
  listed("Metron", true, 5, {
    title: "Metron",
    featured: true,
    featuredOrder: 5,
    oneLiner: "Turn API calls into paid work.",
    image: metronHome,
    imageAlt: "Metron website homepage showing pay-per-request API infrastructure and creator and agent navigation.",
    width: 1901,
    height: 978,
    liveUrl: "https://usemetron.vercel.app/",
    fullPage: { image: metronFullPage, alt: "Full-page capture of the Metron website showing pay-per-request API infrastructure and endpoint sections.", width: 1440, height: 4484 },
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
