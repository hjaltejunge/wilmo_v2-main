import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PricingHero } from "@/components/pricing/pricing-hero"
import { PricingContent } from "@/components/pricing/pricing-content"
import { PricingFAQ } from "@/components/pricing/pricing-faq"
import { pricingFaqs } from "@/lib/pricing-faqs"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema, FAQSchema, SoftwareApplicationSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Pricing — AI Customer Support Plans for Ecommerce",
  description: "Simple, transparent pricing for AI customer support. Scale as you grow. No hidden fees, no long-term contracts.",
  keywords: ["Wilmo pricing", "AI support pricing", "customer service automation cost", "e-commerce support pricing"],
  openGraph: {
    title: "Pricing | Wilmo",
    description: "Simple, transparent pricing for AI customer support. Scale as you grow.",
    url: `${siteConfig.url}/pricing`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Pricing&description=Simple%2C%20transparent%20pricing%20for%20AI%20customer%20support&type=pricing`,
        width: 1200,
        height: 630,
        alt: "Wilmo Pricing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing | Wilmo",
    description: "Simple, transparent pricing for AI customer support. Scale as you grow.",
  },
  alternates: {
    canonical: `${siteConfig.url}/pricing`,
  },
}

export default function PricingPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Pricing", url: "/pricing" },
        ]}
      />
      <FAQSchema items={pricingFaqs} />
      <SoftwareApplicationSchema
        offers={[
          { price: "1000", priceCurrency: "EUR" },
          { price: "3000", priceCurrency: "EUR" },
          { price: "5000", priceCurrency: "EUR" },
          { price: "10000", priceCurrency: "EUR" },
        ]}
      />
      <Navigation />
      <main>
        <PricingHero />
        <PricingContent />
        <PricingFAQ />
        <BookDemoCTA />
      </main>
      <Footer />
    </>
  )
}
