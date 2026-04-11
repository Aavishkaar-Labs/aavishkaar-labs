export const siteConfig = {
  name: "Aavishkaar Labs",
  tagline: "Where Ideas Become Inventions",
  description:
    "Aavishkaar Labs is a technology umbrella brand building the next generation of digital products. From concept to scale — we invent, build, and launch.",
  url: "https://aavishkaarlabs.com",
  ogImage: "/og-image.png",
  creator: "Aavishkaar Labs",
  keywords: [
    "Aavishkaar Labs",
    "technology company",
    "digital products",
    "innovation",
    "software development",
    "app ecosystem",
    "startup studio",
    "product engineering",
  ],
  links: {
    twitter: "https://twitter.com/aavishkaarlabs",
    github: "https://github.com/Aavishkaar-Labs",
    linkedin: "https://linkedin.com/company/aavishkaarlabs",
  },
} as const;

export type SiteConfig = typeof siteConfig;
