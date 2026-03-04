import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CaseStudiesHero, CaseStudiesGrid } from "@/components/case-studies"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Case Studies — AI Customer Support Success Stories",
  description:
    "See how leading e-commerce brands are transforming their customer support with Wilmo's AI platform. Real results, measurable impact.",
  keywords: [
    "Wilmo case studies",
    "AI customer support success stories",
    "e-commerce automation results",
    "customer service ROI",
    "AI support case studies",
  ],
  openGraph: {
    title: "Case Studies | Wilmo",
    description:
      "Real results from real customers. See how e-commerce brands achieve 70%+ automation with Wilmo AI.",
    url: `${siteConfig.url}/cases`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Case%20Studies&description=Real%20results%20from%20real%20customers&type=case-study`,
        width: 1200,
        height: 630,
        alt: "Wilmo Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | Wilmo",
    description:
      "Real results from real customers. See how e-commerce brands achieve 70%+ automation with Wilmo AI.",
  },
  alternates: {
    canonical: `${siteConfig.url}/cases`,
  },
}

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Case Studies", url: "/cases" },
        ]}
      />
      <Navigation />
      <main>
        <CaseStudiesHero />
        <CaseStudiesGrid />
        <BookDemoCTA
          title="Ready to see similar results?"
          description="Join the growing number of e-commerce brands transforming their customer support with Wilmo's AI platform."
        />
      </main>
      <Footer />
    </>
  )
}
