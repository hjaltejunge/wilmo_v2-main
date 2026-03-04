export interface CaseStudyStat {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  company: string;
  industry: string;
  logo?: string;
  image?: string;
  date: string;
  headline: string;
  description: string;
  stats: CaseStudyStat[];
  featured?: boolean;
  comingSoon?: boolean;
  published?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "viamaja",
    company: "Viamaja",
    industry: "E-commerce",
    logo: "/assets/customers/viamaja-logo.svg",
    image: "/assets/case/viamaja-product-1.webp",
    date: "January 2026",
    headline: "78% of tickets on Autopilot, 1.2M DKK saved per year",
    description:
      "How Viamaja put 78% of customer tickets on Autopilot in just 26 days — AI handles responses and actions like refunds, cancellations, and order updates automatically.",
    stats: [
      { label: "Autopilot", value: "78%" },
      { label: "Saved / Year", value: "1.2M DKK" },
      { label: "AI Resolution", value: "1h 33m" },
      { label: "Faster", value: "86%" },
    ],
    featured: true,
  },
  {
    slug: "oversized-lifting-club",
    company: "Oversized Lifting Club",
    industry: "E-commerce",
    logo: "/assets/customers/oversized-lifting-club.png",
    image: "/assets/case/oversized-lifting-club.png",
    date: "February 2026",
    headline: "84% of tickets on Autopilot in 36 days, 231k DKK saved per year",
    description:
      "How Oversized Lifting Club put 84% of customer tickets on Autopilot in just 36 days — saving 231k DKK per year. AI handles responses and actions like refunds, size exchanges, and order updates automatically.",
    stats: [
      { label: "Autopilot", value: "84%" },
      { label: "Saved / Year", value: "231k DKK" },
      { label: "AI Resolution", value: "8h" },
      { label: "Faster", value: "86%" },
    ],
    featured: false,
  },
  {
    slug: "shop-group",
    company: "Shop Group",
    industry: "E-commerce",
    image: "/assets/case/shop-group.png",
    date: "March 2026",
    headline: "Shop Group: 52% Autopilot across Gladkokken & Sobczyk",
    description:
      "Shop Group uses one Wilmo setup for two brands. Gladkokken at 52% Autopilot, Sobczyk just onboarded.",
    stats: [
      { label: "Autopilot", value: "52%" },
      { label: "AI Resolution", value: "2h 12m" },
      { label: "Brands", value: "2" },
    ],
    featured: false,
  },
  {
    slug: "molley-and-my",
    company: "Molley & My",
    industry: "E-commerce",
    logo: "/assets/customers/molley-and-my.png",
    image: "/assets/case/molly-and-my-product.jpg",
    date: "2026",
    headline: "Coming soon",
    description:
      "See how Molley & My transforms their customer support with Wilmo's AI-powered automation.",
    stats: [],
    comingSoon: true,
    published: false,
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => cs.featured);
}

export function getPublishedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => cs.published !== false);
}

export function getAllCaseStudies(): CaseStudy[] {
  return caseStudies;
}
