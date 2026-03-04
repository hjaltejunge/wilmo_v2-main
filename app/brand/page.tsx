import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BrandHero } from "@/components/brand/brand-hero"
import { BrandAssets } from "@/components/brand/brand-assets"
import { BrandColors } from "@/components/brand/brand-colors"
import { BrandContact } from "@/components/brand/brand-contact"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Brand Assets — Logos, Colors & Media Kit",
  description: "Download official Wilmo brand assets, logos, and guidelines. Access our media kit and brand colors for press coverage and partnerships.",
  keywords: ["Wilmo brand", "Wilmo logo", "brand guidelines", "media kit", "brand assets", "press resources"],
  openGraph: {
    title: "Brand | Wilmo",
    description: "Download official Wilmo brand assets and guidelines.",
    url: `${siteConfig.url}/brand`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Brand&description=Official%20brand%20assets%20and%20guidelines&type=default`,
        width: 1200,
        height: 630,
        alt: "Wilmo Brand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand | Wilmo",
    description: "Download official Wilmo brand assets and guidelines.",
  },
  alternates: {
    canonical: `${siteConfig.url}/brand`,
  },
}

export default function BrandPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Brand", url: "/brand" },
        ]}
      />
      <Navigation />
      <main>
        <BrandHero />
        <BrandAssets />
        <BrandColors />
        <BrandContact />
      </main>
      <Footer />
    </>
  )
}
