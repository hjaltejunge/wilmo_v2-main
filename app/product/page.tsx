import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProductHero } from "@/components/product/product-hero"
import { ProductUseCases } from "@/components/product/product-use-cases"
import { ProductChannels } from "@/components/product/product-channels"
import { ProductBenefits } from "@/components/product/product-benefits"
import { ProductWhySwitch } from "@/components/product/product-why-switch"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "AI Customer Support Platform for Ecommerce",
  description: "Discover how Wilmo's AI-powered customer support handles order tracking, returns, product questions, and more for e-commerce brands.",
  keywords: ["AI customer support product", "e-commerce automation", "order tracking AI", "returns automation", "customer service AI"],
  openGraph: {
    title: "Product | Wilmo",
    description: "AI-powered customer support that handles order tracking, returns, and product questions automatically.",
    url: `${siteConfig.url}/product`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Product&description=AI-powered%20customer%20support%20for%20e-commerce&type=product`,
        width: 1200,
        height: 630,
        alt: "Wilmo Product",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Product | Wilmo",
    description: "AI-powered customer support that handles order tracking, returns, and product questions automatically.",
  },
  alternates: {
    canonical: `${siteConfig.url}/product`,
  },
}

export default function ProductPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Product", url: "/product" },
        ]}
      />
      <Navigation />
      <main>
        <ProductHero />
        <ProductUseCases />
        <ProductChannels />
        <ProductBenefits />
        <ProductWhySwitch />
        <BookDemoCTA />
      </main>
      <Footer />
    </>
  )
}
