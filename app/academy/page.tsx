import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AcademyHero } from "@/components/academy/academy-hero"
import { AcademyGuides } from "@/components/academy/academy-guides"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Academy — AI Customer Support Guides & Tutorials",
  description: "Learn how to get the most out of Wilmo. Setup guides, tutorials, and best practices for AI customer support.",
  keywords: ["Wilmo academy", "AI support guides", "customer service tutorials", "setup guides", "integration tutorials"],
  openGraph: {
    title: "Academy | Wilmo",
    description: "Setup guides and best practices for AI-powered customer support.",
    url: `${siteConfig.url}/academy`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Wilmo%20Academy&description=Guides%20and%20tutorials%20for%20AI%20customer%20support&type=guide`,
        width: 1200,
        height: 630,
        alt: "Wilmo Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Academy | Wilmo",
    description: "Setup guides and best practices for AI-powered customer support.",
  },
  alternates: {
    canonical: `${siteConfig.url}/academy`,
  },
}

export default function AcademyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Academy", url: "/academy" },
        ]}
      />
      <Navigation />
      <main>
        <AcademyHero />
        <AcademyGuides />
        <BookDemoCTA />
      </main>
      <Footer />
    </>
  )
}
