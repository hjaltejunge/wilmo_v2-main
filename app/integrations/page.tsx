import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { IntegrationsHero } from "@/components/integrations/integrations-hero"
import { IntegrationsGrid } from "@/components/features/integrations-grid"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Integrations — Connect Shopify, Zendesk & 30+ Tools",
  description: "Connect Wilmo with your favorite e-commerce platforms, helpdesks, and tools. Shopify, WooCommerce, Zendesk, Gorgias, and 30+ more integrations.",
  keywords: ["Wilmo integrations", "Shopify integration", "WooCommerce integration", "Zendesk migration", "Gorgias migration", "e-commerce integrations"],
  openGraph: {
    title: "Integrations | Wilmo",
    description: "Connect Wilmo with 30+ e-commerce platforms, helpdesks, and tools.",
    url: `${siteConfig.url}/integrations`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Integrations&description=Connect%20with%2030%2B%20e-commerce%20platforms%20and%20tools&type=integration`,
        width: 1200,
        height: 630,
        alt: "Wilmo Integrations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Integrations | Wilmo",
    description: "Connect Wilmo with 30+ e-commerce platforms, helpdesks, and tools.",
  },
  alternates: {
    canonical: `${siteConfig.url}/integrations`,
  },
}

export default function IntegrationsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Integrations", url: "/integrations" },
        ]}
      />
      <Navigation />
      <main>
        <IntegrationsHero />
        <IntegrationsGrid />
        <BookDemoCTA />
      </main>
      <Footer />
    </>
  )
}
