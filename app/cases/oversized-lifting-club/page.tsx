import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CaseHero } from "@/components/case/case-hero";
import { CaseTechStack } from "@/components/case/case-tech-stack";
import { CaseJourney } from "@/components/case/case-journey";
import { CaseTicketDistribution } from "@/components/case/case-ticket-distribution";
import { CaseResolutionTime } from "@/components/case/case-resolution-time";
import { CaseMigration } from "@/components/case/case-migration";
import { CaseTestimonial } from "@/components/case/case-testimonial";
import { BookDemoCTA } from "@/components/features/book-demo-cta";
import { siteConfig } from "@/lib/seo-config";

const oversizedLiftingClubData = {
  company: "Oversized Lifting Club",
  industry: "E-commerce",
  date: "February 2026",
  headline: "Oversized Lifting Club puts 84% of tickets on Autopilot, 231k DKK saved per year",
  description:
    "How Oversized Lifting Club put 84% of customer tickets on Autopilot in just 36 days — saving 231k DKK per year. AI handles responses and actions like refunds, size exchanges, and order updates automatically. Saving time, cutting costs, and making customers happier.",
  stats: [
    { label: "Tickets on Autopilot", value: "84%" },
    { label: "Saved / Year", value: "231k DKK" },
    { label: "AI Resolution Time", value: "8h" },
  ],
  techStack: {
    current: ["Shopify", "Smartpack", "Returnflows", "Postnord", "GLS"],
    migratedFrom: "Gmail",
    migrationNote: "One-click migration in 5 minutes — syncs all data",
  },
  journey: [
    {
      date: "Jan 22",
      autopilot: "0%",
      title: "Migrates from Gmail to Wilmo",
      description: "Oversized Lifting Club migrates from Gmail to Wilmo",
      detail:
        "All historical tickets and data imported seamlessly via Gmail integration. AI trained on all previous customer conversations.",
    },
    {
      date: "Jan 28",
      autopilot: "12%",
      title: "Size & Fit Inquiries",
      description: "First Autopilot: Sizing questions",
      detail:
        "AI agent answers sizing questions using product data and fit guides, helping customers choose the right size for apparel.",
    },
    {
      date: "Feb 2",
      autopilot: "28%",
      title: "Order Cancellations",
      description: "Cancel order requests automated",
      detail:
        "AI agent automatically cancels orders in Shopify when customers request it, then sends confirmation email.",
    },
    {
      date: "Feb 8",
      autopilot: "45%",
      title: "Returns & Exchanges",
      description: "+17% Autopilot in one day",
      detail:
        "Return requests and size exchange instructions now fully automated. AI guides customers through the entire return process via Returnflows.",
    },
    {
      date: "Feb 15",
      autopilot: "62%",
      title: "Shipping Inquiries",
      description: '"Where is my order?"',
      detail:
        "AI looks up orders in Shopify & Shipmondo, finds tracking from Postnord, GLS, Bring, and DAO, then checks delivery status before responding.",
    },
    {
      date: "Feb 22",
      autopilot: "72%",
      title: "Pre-Sales & Product Info",
      description: "72% total Autopilot achieved",
      detail:
        "Product questions about materials, fit, and availability answered by AI. Pre-sales inquiries handled automatically.",
    },
    {
      date: "Feb 27",
      autopilot: "84%",
      title: "84% Autopilot Achieved",
      description: "Full automation in 36 days",
      detail:
        "Reached 84% of tickets on Autopilot within 36 days of migrating to Wilmo — from 0% to full automation.",
    },
  ],
  ticketDistribution: [
    { category: "Shipping", percentage: 23 },
    { category: "Return Requests", percentage: 27 },
    { category: "Product Defect", percentage: 22 },
    { category: "Pre-Sales", percentage: 4 },
    { category: "In Stock Questions", percentage: 3 },
    { category: "Order Edits", percentage: 3 },
    { category: "Cancel Order", percentage: 2 },
  ],
  resolutionTime: {
    before: {
      value: "58h",
      label: "January Average",
      sublabel: "Before Wilmo",
    },
    after: {
      value: "8h",
      label: "February Average",
      sublabel: "All tickets combined",
    },
    aiOnly: {
      value: "2h 15m",
      label: "AI-Only Resolution",
      sublabel: "Tickets solved by Wilmo AI",
    },
  },
  migration: {
    title: "Seamless Migration",
    subtitle: "From Gmail to Wilmo",
    description:
      "Oversized Lifting Club migrated from Gmail without losing a single ticket. Our Gmail integration pulled all historical data, allowing the AI to train on years of customer conversations from day one.",
    features: [
      "All historical tickets imported",
      "Customer data preserved",
      "AI trained on existing conversations",
      "Zero downtime during switch",
    ],
  },
  testimonial: {
    quote:
      "We went from drowning in support tickets to having most of them handled while we sleep. Wilmo just gets it.",
    author: "Casper Sobcyk",
    role: "Founder, Oversized Lifting Club",
    // image: "/assets/customers/casper-sobcyk.png", // Add when available
  },
};

export const metadata: Metadata = {
  title: "Oversized Lifting Club Case Study - 84% Autopilot",
  description:
    "How Oversized Lifting Club put 84% of customer tickets on Autopilot in just 36 days with Wilmo's AI customer support.",
  keywords: [
    "Oversized Lifting Club case study",
    "AI customer support success",
    "e-commerce automation",
    "Gmail migration",
    "fitness apparel customer service",
  ],
  openGraph: {
    title: "Oversized Lifting Club Case Study | Wilmo",
    description:
      "84% Autopilot in 36 days. See how Oversized Lifting Club transformed their customer support with Wilmo AI.",
    url: `${siteConfig.url}/cases/oversized-lifting-club`,
    type: "article",
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Oversized%20Lifting%20Club%20Case%20Study&description=84%25%20Autopilot%20in%2036%20Days&type=case-study`,
        width: 1200,
        height: 630,
        alt: "Oversized Lifting Club Case Study - Wilmo AI Customer Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oversized Lifting Club Case Study | Wilmo",
    description: "84% Autopilot in 36 days.",
  },
  alternates: {
    canonical: `${siteConfig.url}/cases/oversized-lifting-club`,
  },
};

export default function OversizedLiftingClubCasePage() {
  return (
    <>
      <Navigation />
      <main>
        <CaseHero data={oversizedLiftingClubData} />
        <CaseTechStack data={oversizedLiftingClubData.techStack} />
        <CaseJourney data={oversizedLiftingClubData.journey} days={36} />
        <CaseTicketDistribution
          data={oversizedLiftingClubData.ticketDistribution}
        />

        <CaseMigration data={oversizedLiftingClubData.migration} />
        <BookDemoCTA
          title="Ready to automate your support?"
          description="Join Oversized Lifting Club and other leading e-commerce brands saving thousands every month with Wilmo's AI customer support."
        />
      </main>
      <Footer />
    </>
  );
}
