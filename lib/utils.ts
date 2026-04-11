export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Generate JSON-LD structured data for SEO
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aavishkaar Labs",
    alternateName: "Aavishkaar",
    url: "https://aavishkaarlabs.com",
    logo: "https://aavishkaarlabs.com/logo.svg",
    description:
      "A technology umbrella brand building the next generation of digital products and applications.",
    foundingDate: "2026",
    sameAs: [
      "https://twitter.com/aavishkaarlabs",
      "https://linkedin.com/company/aavishkaarlabs",
      "https://github.com/aavishkaarlabs",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "hello@aavishkaarlabs.com",
    },
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Aavishkaar Labs",
    url: "https://aavishkaarlabs.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://aavishkaarlabs.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };
}
