import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CaseHero } from "@/components/case/case-hero";
import { CaseTechStack } from "@/components/case/case-tech-stack";
import { CaseDualTimeline } from "@/components/case/case-dual-timeline";
import { CaseTicketDistribution } from "@/components/case/case-ticket-distribution";
import { CaseResolutionTime } from "@/components/case/case-resolution-time";
import { CaseMigration } from "@/components/case/case-migration";
import { CaseTestimonial } from "@/components/case/case-testimonial";
import { BookDemoCTA } from "@/components/features/book-demo-cta";
import {
  ArticleSchema,
  BreadcrumbSchema,
} from "@/components/seo/structured-data";
import { siteConfig } from "@/lib/seo-config";
import { fetchShopGroupCaseStats } from "@/app/api/cases/shop-group/stats/actions";

// Default static data (used when live stats API is unavailable or as fallback)
const shopGroupDefaultData = {
  company: "Shop Group",
  industry: "E-commerce",
  date: "March 2026",
  headline: "Shop Group puts 52% of tickets on Autopilot across two brands",
  description:
    "Shop Group uses one Wilmo setup for Gladkokken and Sobczyk. Gladkokken migrated Jan 25 and is now at 52% Autopilot. Sobczyk connected Feb 26 and is ramping up.",
  stats: [
    { label: "Tickets on Autopilot", value: "52%" },
    { label: "Brands", value: "2" },
    { label: "Gladkokken", value: "52% Autopilot" },
    { label: "Sobczyk", value: "Just onboarded" },
  ],
  techStack: {
    current: ["Bring", "Homerunner", "Reversio", "Shopify", "Smartpack"],
    migratedFrom: "Herodesk",
    migrationNote: "One-click migration in 5 minutes — syncs all data",
  },
  dualTimeline: {
    gladkokken: {
      name: "Gladkokken",
      logo: "/assets/customers/gladkokken-logo.svg",
      steps: [
        {
          date: "Jan 25",
          autopilot: "0%",
          title: "Migrated to Wilmo",
          detail:
            "Gladkokken migrates to Wilmo. All historical tickets and customer data imported. AI trained on kitchen equipment — air fryers, cookware, accessories.",
        },
        {
          date: "Feb 1",
          autopilot: "~15%",
          title: "Order/Shipping Status & Exchange Request",
          detail:
            "First categories on Autopilot. AI handles shipping inquiries and exchange requests automatically.",
        },
        {
          date: "Feb 10",
          autopilot: "~30%",
          title: "Warped/Bulging Pan, Appliance Defect, Restock Inquiry",
          detail:
            "Product defect and restock categories added. AI guides customers through cookware and appliance issues, and answers stock questions.",
        },
        {
          date: "Feb 20",
          autopilot: "~42%",
          title:
            "Price Match, Ice Cream Maker Defect, Cancel Order, Air Fryer Defect",
          detail:
            "Price adjustments, appliance defects (ice cream maker, air fryer), and order cancellations now on Autopilot.",
        },
        {
          date: "Mar 1",
          autopilot: "52%",
          title: "52% Autopilot achieved",
          detail:
            "9 ticket categories on Autopilot: Order/Shipping Status, Exchange Request, Warped/Bulging Pan, Appliance Defect, Restock Inquiry, Price Match/Adjustment, Ice Cream Maker Defect, Cancel Order, Air Fryer Defect.",
        },
      ],
    },
    sobczyk: {
      name: "Sobczyk",
      logo: "/assets/customers/sobczyk-logo.svg",
      steps: [
        {
          date: "Feb 26",
          autopilot: "0%",
          title: "Migrated to Wilmo",
          detail:
            "Sobczyk added to the same Wilmo team. Historical tickets imported. No Autopilot yet — ramping up.",
        },
      ],
    },
  },
  ticketDistribution: [
    { category: "Order/Shipping Status", percentage: 19, autopilot: true },
    { category: "Exchange Request", percentage: 7, autopilot: true },
    { category: "Warped/Bulging Pan", percentage: 6, autopilot: true },
    { category: "Appliance Defect", percentage: 5, autopilot: true },
    { category: "Restock Inquiry", percentage: 5, autopilot: true },
    { category: "Price Match/Adjustment", percentage: 3, autopilot: true },
    { category: "Ice Cream Maker Defect", percentage: 2, autopilot: true },
    { category: "Cancel Order", percentage: 2, autopilot: true },
    { category: "Air Fryer Defect", percentage: 2, autopilot: true },
    { category: "Air Fryer Drawer Coating", percentage: 1, autopilot: true },
    { category: "Other", percentage: 47, autopilot: false },
  ],
  resolutionTime: {
    before: {
      value: "52h",
      label: "January Average",
      sublabel: "Before Wilmo",
    },
    after: {
      value: "5h 47m",
      label: "March Average",
      sublabel: "All tickets combined",
    },
    aiOnly: {
      value: "4h 53m",
      label: "AI-Only Resolution",
      sublabel: "Tickets solved by Wilmo AI",
    },
  },
  migration: {
    title: "Seamless Migration",
    subtitle: "From Herodesk to Wilmo",
    description:
      "Shop Group migrated Gladkokken and Sobczyk from Herodesk without losing a single ticket. Our Herodesk integration pulled all historical data for both brands, allowing the AI to train on years of customer conversations from day one.",
    features: [
      "All historical tickets from both brands imported",
      "Customer data preserved per storefront",
      "AI trained on Gladkokken & Sobczyk conversations",
      "Zero downtime during switch",
    ],
  },
  testimonial: {
    quote:
      "With Wilmo, we can resolve 10 tickets in the same time it used to take us to handle just 1 in our old support system.",
    author: "Oscar Cordes",
    role: "CEO Shop Group",
    image: "/assets/customers/oscar-cordes.png",
  },
};

export const metadata: Metadata = {
  title: "Shop Group Case Study - 52% Autopilot across Gladkokken & Sobczyk",
  description:
    "Shop Group puts 52% of tickets on Autopilot across Gladkokken and Sobczyk. One Wilmo setup, two brands. Gladkokken live Jan 25, Sobczyk Feb 26.",
  keywords: [
    "Shop Group case study",
    "Gladkokken AI support",
    "Sobczyk",
    "kitchen e-commerce",
    "multi-brand customer support",
  ],
  openGraph: {
    title: "Shop Group Case Study | Wilmo",
    description:
      "Shop Group: 52% Autopilot across Gladkokken & Sobczyk. One Wilmo setup serving both brands.",
    url: `${siteConfig.url}/cases/shop-group`,
    type: "article",
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Shop%20Group%20Case%20Study&description=52%25%20Autopilot%20%E2%80%A2%20Gladkokken%20%26%20Sobczyk&type=case-study`,
        width: 1200,
        height: 630,
        alt: "Shop Group Case Study - Wilmo AI Customer Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop Group Case Study | Wilmo",
    description: "52% Autopilot across Gladkokken & Sobczyk.",
  },
  alternates: {
    canonical: `${siteConfig.url}/cases/shop-group`,
  },
};

export default async function ShopGroupCasePage() {
  // Try to fetch live stats from Supabase; fall back to defaults if unavailable
  const liveStats = await fetchShopGroupCaseStats();
  const data = liveStats
    ? {
        ...shopGroupDefaultData,
        stats: liveStats.stats,
        resolutionTime: liveStats.resolutionTime,
        ticketDistribution: liveStats.ticketDistribution,
      }
    : shopGroupDefaultData;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Case Studies", url: "/cases" },
          { name: "Shop Group", url: "/cases/shop-group" },
        ]}
      />
      <ArticleSchema
        headline="Shop Group Case Study - 52% Autopilot across Gladkokken & Sobczyk"
        description="Shop Group puts 52% of tickets on Autopilot. One Wilmo setup for Gladkokken and Sobczyk."
        url={`${siteConfig.url}/cases/shop-group`}
      />
      <Navigation />
      <main>
        <CaseHero data={data} />
        <CaseTechStack data={data.techStack} />
        <CaseDualTimeline
          brandA={data.dualTimeline.gladkokken}
          brandB={data.dualTimeline.sobczyk}
          company="Shop Group"
          days={36}
        />
        <CaseTicketDistribution data={data.ticketDistribution} />

        <CaseMigration data={data.migration} />
        <CaseTestimonial data={data.testimonial} />
        <BookDemoCTA
          title="Ready to automate your support?"
          description="Join Shop Group and other leading e-commerce brands saving thousands every month with Wilmo's AI customer support."
        />
      </main>
      <Footer />
    </>
  );
}
