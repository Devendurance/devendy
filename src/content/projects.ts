import type { Project } from "./types";
import nostosHome from "@/assets/projects/nostos-home.png";
import omnisRouterHome from "@/assets/projects/omnis-router-home.png";
import signalCityHome from "@/assets/projects/signal-city-home.png";
import providusHome from "@/assets/projects/providus-home.png";
import metronHome from "@/assets/projects/metron-home.png";

type FeaturedProjectSeed = {
  title: string;
  featured: true;
  featuredOrder: number;
  oneLiner: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  liveUrl: string;
};

const listed = (title: string, featured = false, featuredOrder?: number, seed?: FeaturedProjectSeed): Project => ({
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
  featuredVisual: seed ? {
    src: seed.image,
    alt: seed.imageAlt,
    width: seed.width,
    height: seed.height,
    focalPosition: "top center",
    verification: "verified",
  } : undefined,
  links: seed ? [{ label: "View project", href: seed.liveUrl, kind: "live", verification: "verified" }] : [],
  metrics: [],
  awards: [],
  verification: {
    overall: "unverified",
    fields: seed ? { oneLiner: "verified", featuredVisual: "verified" } : undefined,
  },
});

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
  }),
  listed("FullRoar"),
  listed("Vindex"),
  listed("Arete"),
  listed("Sigillum"),
];
