import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { LogoCloud } from "@/components/home/logo-cloud"
import { ProblemSection } from "@/components/home/problem-section"
import { FeaturesSection } from "@/components/home/features-section"
import { HowItWorks } from "@/components/home/how-it-works"
import { ViamajaCaseStudy } from "@/components/home/viamaja-case-study"
import { PrimaryCTA } from "@/components/patterns"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: `${siteConfig.name} - ${siteConfig.tagline}`,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: {
    title: `${siteConfig.name} - ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=${encodeURIComponent(siteConfig.name)}&description=${encodeURIComponent(siteConfig.tagline)}`,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} - ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  alternates: {
    canonical: siteConfig.url,
  },
}

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <LogoCloud />
        <ProblemSection />
        <FeaturesSection />
        <HowItWorks />
        <ViamajaCaseStudy />
        {/*<TestimonialsSection />*/}
        <PrimaryCTA
          title="Ready to transform your customer support?"
          description="Join hundreds of e-commerce brands using Wilmo to deliver exceptional experiences at scale."
          buttons={[
            {
              label: "Book a Demo",
              href: "/demo",
              showArrow: true,
            },
          ]}
          background="grid"
        />
      </main>
      <Footer />
    </>
  )
}
