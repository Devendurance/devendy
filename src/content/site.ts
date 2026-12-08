export const siteMeta = {
  name: "Endurance Udoh",
  shortName: "Endy",
  title: "Endy | AI infrastructure, agentic engineering, and developer adoption",
  description:
    "Endy builds with emerging AI infrastructure, helps developers understand complex systems, and turns learning into products, tooling, and evidence.",
  siteUrl: import.meta.env.VITE_SITE_URL || "http://localhost:5173",
  socialImage: "/og-cover.svg",
  links: {
    x: "https://x.com/geniusendy",
    telegram: "https://t.me/devendurance",
    calendly: "https://calendly.com/devendurance/30mins-with-endurance",
  },
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Contributions", href: "/contributions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
