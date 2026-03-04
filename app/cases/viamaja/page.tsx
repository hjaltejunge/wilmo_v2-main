import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CaseHero } from "@/components/case/case-hero"
import { CaseTechStack } from "@/components/case/case-tech-stack"
import { CaseJourney } from "@/components/case/case-journey"
import { CaseTicketDistribution } from "@/components/case/case-ticket-distribution"
import { CaseResolutionTime } from "@/components/case/case-resolution-time"
import { CaseMigration } from "@/components/case/case-migration"
import { CaseTestimonial } from "@/components/case/case-testimonial"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { ArticleSchema, BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

const viamajaData = {
  company: "Viamaja",
  industry: "E-commerce",
  date: "January 2026",
  headline: "Viamaja saves 1.2M DKK/year with 78% of tickets on Autopilot",
  description:
    "How Viamaja put 78% of customer tickets on Autopilot in just 26 days — AI handles responses and actions like refunds, cancellations, and order updates automatically. Saving time, cutting costs, and making customers happier.",
  stats: [
    { label: "Tickets on Autopilot", value: "78%" },
    { label: "DKK Saved / Year", value: "1.2M" },
    { label: "AI Resolution Time", value: "1h 33m" },
    { label: "Faster Resolution", value: "86%" },
  ],
  techStack: {
    current: ["Shopify", "Smartpack", "Reversio", "GLS", "Postnord", "DAO"],
    migratedFrom: "Herodesk",
    migrationNote: "One-click migration in 5 minutes — syncs all data",
  },
  journey: [
    {
      date: "Dec 18",
      autopilot: "0%",
      title: "Migrates from Herodesk to Wilmo",
      description: "Viamaja migrates from Herodesk to Wilmo",
      detail: "All historical tickets and data imported seamlessly via Herodesk integration. AI trained on all previous customer conversations.",
    },
    {
      date: "Dec 27",
      autopilot: "4%",
      title: "Order Cancellations",
      description: "First Autopilot: Cancel order requests",
      detail: "AI agent automatically cancels orders in Shopify when customers request it, then sends confirmation email.",
    },
    {
      date: "Dec 31",
      autopilot: "8%",
      title: "Damaged in Transit",
      description: "Handling damaged item reports",
      detail: "Customers reporting items damaged during transport now handled automatically with return instructions.",
    },
    {
      date: "Jan 2",
      autopilot: "41%",
      title: "Defects & Returns",
      description: "+33% Autopilot in one day",
      detail: "Product defect questions and return instructions now fully automated. AI guides customers through the entire return process.",
    },
    {
      date: "Jan 12",
      autopilot: "67%",
      title: "Shipping Inquiries",
      description: '"Where is my order?"',
      detail: "AI looks up orders in Shopify & Smartpack, finds tracking from Postnord, GLS, Bring, and DAO, then checks delivery status before responding.",
    },
    {
      date: "Jan 13",
      autopilot: "78%",
      title: "Stock & Pre-Sales",
      description: "78% total Autopilot achieved",
      detail: "Stock availability questions via Smartpack & Shopify warehouse integration, plus pre-sales product questions answered by AI.",
    },
  ],
  ticketDistribution: [
    { category: "Shipping", percentage: 24 },
    { category: "Return Requests", percentage: 19 },
    { category: "Product Defect", percentage: 17 },
    { category: "Order Edits", percentage: 11 },
    { category: "Pre-Sales", percentage: 8 },
    { category: "In Stock Questions", percentage: 6 },
    { category: "Cancel Order", percentage: 3 },
  ],
  resolutionTime: {
    before: { value: "70h", label: "December Average", sublabel: "Before Wilmo" },
    after: { value: "10h", label: "January Average", sublabel: "All tickets combined" },
    aiOnly: { value: "1h 33m", label: "AI-Only Resolution", sublabel: "Tickets solved by Wilmo AI" },
  },
  migration: {
    title: "Seamless Migration",
    subtitle: "From Herodesk to Wilmo",
    description:
      "Viamaja migrated from Herodesk without losing a single ticket. Our Herodesk integration pulled all historical data, allowing the AI to train on years of customer conversations from day one.",
    features: [
      "All historical tickets imported",
      "Customer data preserved",
      "AI trained on existing conversations",
      "Zero downtime during switch",
    ],
  },
  testimonial: {
    quote: "It's amazing to see how quickly it creates value – both for customers and for the team.",
    author: "Søren Nielsen",
    role: "Owner of Viamaja",
    image: "/assets/customers/viamaja-soren.webp",
  },
}

export const metadata: Metadata = {
  title: "Viamaja Case Study - 78% Autopilot, 1.2M DKK Saved",
  description: "How Viamaja put 78% of customer tickets on Autopilot in just 26 days with Wilmo's AI customer support, saving 1.2M DKK per year.",
  keywords: ["Viamaja case study", "AI customer support success", "e-commerce automation", "Herodesk migration", "customer service ROI"],
  openGraph: {
    title: "Viamaja Case Study | Wilmo",
    description: "78% Autopilot in 26 days. 1.2M DKK saved per year. See how Viamaja transformed their customer support with Wilmo AI.",
    url: `${siteConfig.url}/cases/viamaja`,
    type: "article",
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Viamaja%20Case%20Study&description=78%25%20Autopilot%20%E2%80%A2%201.2M%20DKK%20Saved%2FYear&type=case-study`,
        width: 1200,
        height: 630,
        alt: "Viamaja Case Study - Wilmo AI Customer Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Viamaja Case Study | Wilmo",
    description: "78% Autopilot in 26 days. 1.2M DKK saved per year.",
  },
  alternates: {
    canonical: `${siteConfig.url}/cases/viamaja`,
  },
}

export default function ViamajaCasePage() {
  return (
    <>
      <Navigation />
      <main>
        <CaseHero data={viamajaData} />
        <CaseTechStack data={viamajaData.techStack} />
        <CaseJourney data={viamajaData.journey} days={26} />
        <CaseTicketDistribution data={viamajaData.ticketDistribution} />
        <CaseResolutionTime data={viamajaData.resolutionTime} />
        <CaseMigration data={viamajaData.migration} />
        <CaseTestimonial data={viamajaData.testimonial} />
        <BookDemoCTA
          title="Ready to automate your support?"
          description="Join Viamaja and other leading e-commerce brands saving thousands every month with Wilmo's AI customer support."
        />
      </main>
      <Footer />
    </>
  )
}
