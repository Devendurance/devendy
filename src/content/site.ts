export const siteMeta = {
  name: "Endurance Udoh",
  shortName: "Endy",
  title: "Endy (Endurance Udoh) | Creative Engineer working with AI and creative APIs",
  description:
    "Endurance Udoh, known as Endy, is a creative engineer building with emerging AI and creative APIs, then sharing prototypes, games, demos, guides, and the engineering behind them.",
  siteUrl: (import.meta.env.VITE_SITE_URL || "https://www.devendy.xyz").replace(/\/$/, ""),
  socialImage: "/og-cover.png",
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
