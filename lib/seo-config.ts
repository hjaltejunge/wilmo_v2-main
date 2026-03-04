/**
 * Centralized SEO Configuration for Wilmo
 * Contains site-wide constants, metadata templates, and utility functions
 */

export const siteConfig = {
  name: "Wilmo",
  tagline: "AI Customer Support for Ecommerce",
  description:
    "Wilmo is the AI-powered customer support platform for e-commerce. Built for AI agents, not humans. Automate support across every channel and delight customers 24/7.",
  url: "https://wilmo.ai",
  ogImage: "/og-image.png",
  twitterHandle: "@wilmo_ai",
  email: "hello@wilmo.ai",
  contactEmail: "villads@wilmo.ai",
  founder: "Wilmo Team",
  foundingDate: "2024",
  logoUrl: "/wilmo-logo.png",
  themeColor: {
    light: "#0d9488",
    dark: "#14b8a6",
  },
  keywords: [
    "AI customer support",
    "ecommerce customer service",
    "automated support",
    "AI agents",
    "helpdesk automation",
    "e-commerce support",
    "customer service automation",
    "Shopify support",
    "WooCommerce support",
    "order tracking AI",
  ] as string[],
  social: {
    twitter: "https://twitter.com/wilmo_ai",
    linkedin: "https://linkedin.com/company/wilmo",
  },
  contactInfo: {
    general: {
      label: "General Inquiries",
      email: "hello@wilmo.ai",
    },
    sales: {
      label: "Sales & Partnerships",
      email: "sales@wilmo.ai",
    },
    press: {
      label: "Press & Media",
      email: "press@wilmo.ai",
    },
  },
} as const

export type PageType =
  | "home"
  | "about"
  | "pricing"
  | "demo"
  | "product"
  | "integrations"
  | "integration-detail"
  | "academy"
  | "guide"
  | "case-study"
  | "legal"
  | "documents"

export interface PageMetadata {
  title: string
  description: string
  keywords?: string[]
  noIndex?: boolean
  type?: "website" | "article" | "product"
  image?: string
  canonical?: string
}

/**
 * Default metadata templates for different page types
 */
export const pageMetadataTemplates: Record<PageType, PageMetadata> = {
  home: {
    title: `${siteConfig.name} - ${siteConfig.tagline}`,
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    type: "website",
  },
  about: {
    title: `About Us | ${siteConfig.name}`,
    description:
      "Meet the team behind Wilmo. We're on a mission to revolutionize customer support with AI-powered automation for e-commerce brands.",
    keywords: ["about Wilmo", "AI customer support team", "e-commerce support company"],
    type: "website",
  },
  pricing: {
    title: `Pricing | ${siteConfig.name}`,
    description:
      "Simple, transparent pricing for AI customer support. Scale as you grow. No hidden fees, no long-term contracts.",
    keywords: ["Wilmo pricing", "AI support pricing", "customer service automation cost"],
    type: "website",
  },
  demo: {
    title: `Book a Demo | ${siteConfig.name}`,
    description:
      "See Wilmo in action. Book a personalized demo to learn how AI-powered customer support can transform your e-commerce business.",
    keywords: ["Wilmo demo", "AI support demo", "e-commerce customer service demo"],
    type: "website",
  },
  product: {
    title: `Product | ${siteConfig.name}`,
    description:
      "Discover how Wilmo's AI-powered customer support handles order tracking, returns, product questions, and more for e-commerce brands.",
    keywords: ["AI support product", "e-commerce automation", "order tracking AI", "returns automation"],
    type: "website",
  },
  integrations: {
    title: `Integrations | ${siteConfig.name}`,
    description:
      "Connect Wilmo with your favorite e-commerce platforms, helpdesks, and tools. Shopify, WooCommerce, Zendesk, and 30+ more integrations.",
    keywords: ["Wilmo integrations", "Shopify integration", "WooCommerce integration", "Zendesk migration"],
    type: "website",
  },
  "integration-detail": {
    title: `Integration | ${siteConfig.name}`,
    description: "Connect your tools with Wilmo for seamless AI-powered customer support.",
    keywords: ["Wilmo integration"],
    type: "website",
  },
  academy: {
    title: `Academy | ${siteConfig.name}`,
    description:
      "Learn how to get the most out of Wilmo. Guides, tutorials, and best practices for AI-powered customer support.",
    keywords: ["Wilmo academy", "AI support guides", "customer service tutorials"],
    type: "website",
  },
  guide: {
    title: `Guide | ${siteConfig.name}`,
    description: "Step-by-step guide to help you succeed with Wilmo's AI customer support platform.",
    keywords: ["Wilmo guide", "AI support tutorial"],
    type: "article",
  },
  "case-study": {
    title: `Case Study | ${siteConfig.name}`,
    description: "See how e-commerce brands are transforming their customer support with Wilmo's AI platform.",
    keywords: ["Wilmo case study", "AI support success story", "e-commerce customer service"],
    type: "article",
  },
  legal: {
    title: `Legal | ${siteConfig.name}`,
    description: "Legal information, terms of service, and privacy policy for Wilmo.",
    keywords: ["Wilmo legal", "terms of service", "privacy policy"],
    type: "website",
  },
  documents: {
    title: `Documentation | ${siteConfig.name}`,
    description: "Technical documentation and API reference for Wilmo's AI customer support platform.",
    keywords: ["Wilmo documentation", "API reference", "technical docs"],
    type: "website",
  },
}

/**
 * Generate full page title with site name
 */
export function generatePageTitle(pageTitle: string, includeSiteName = true): string {
  if (!includeSiteName) return pageTitle
  if (pageTitle.includes(siteConfig.name)) return pageTitle
  return `${pageTitle} | ${siteConfig.name}`
}

/**
 * Generate canonical URL for a path
 */
export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`
  return `${siteConfig.url}${cleanPath}`
}

/**
 * Generate Open Graph image URL
 */
export function getOgImageUrl(params?: {
  title?: string
  description?: string
  type?: string
}): string {
  const baseUrl = `${siteConfig.url}/api/og`
  if (!params) return `${siteConfig.url}${siteConfig.ogImage}`

  const searchParams = new URLSearchParams()
  if (params.title) searchParams.set("title", params.title)
  if (params.description) searchParams.set("description", params.description)
  if (params.type) searchParams.set("type", params.type)

  return `${baseUrl}?${searchParams.toString()}`
}

/**
 * Truncate text to a maximum length for meta descriptions
 */
export function truncateDescription(text: string, maxLength = 160): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - 3).trim() + "..."
}

/**
 * Generate keywords array from a string
 */
export function parseKeywords(keywords: string | string[]): string[] {
  if (Array.isArray(keywords)) return keywords
  return keywords.split(",").map((k) => k.trim())
}

/**
 * Pages that should not be indexed by search engines
 */
export const noIndexPages = [
  "/preview",
  "/showcase",
]

/**
 * Check if a path should be noindexed
 */
export function shouldNoIndex(path: string): boolean {
  return noIndexPages.some((p) => path.startsWith(p))
}

/**
 * Integration category display names for SEO
 */
export const categoryDisplayNames: Record<string, string> = {
  ecommerce: "E-commerce Platforms",
  shipping: "Shipping & Logistics",
  email: "Email Integrations",
  warehouse: "Warehouse Management",
  returns: "Returns Management",
  migrations: "Helpdesk Migrations",
}
