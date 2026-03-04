import type { Metadata } from "next"
import { DemoLanding } from "@/components/lead-capture"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "See How E-commerce Brands Cut Support Costs by 80% | Wilmo",
  description: "Watch how you can create custom AI agents that take action in all your systems and resolve customer support tickets on autopilot.",
  openGraph: {
    title: "See How E-commerce Brands Cut Support Costs by 80% | Wilmo",
    description: "Watch how you can create custom AI agents that take action in all your systems.",
    url: `${siteConfig.url}/get-demo`,
  },
}

export default function GetDemoPage() {
  return (
    <main className="min-h-screen bg-background">
      <DemoLanding
        label="Watch the Demo"
        headline="See How E-commerce Brands"
        headlineHighlight="Cut Support Costs by 80%"
        subheadline="Watch how you can create custom AI agents in Wilmo that take action in all your systems and resolve customer support tickets on autopilot."
        benefits={[
          "78% tickets on autopilot",
          "Instant 24/7 responses",
          "Live in under 1 hour",
        ]}
        thumbnailUrl="/assets/demo-video-cover.png"
        testimonial={{
          quote: "We saved 1.2 million DKK in the first year. It's amazing to see how quickly it creates value – both for customers and for the team.",
          author: "Søren Nielsen",
          role: "Owner of Viamaja",
          image: "/assets/customers/viamaja-soren.webp",
          logo: "/assets/customers/viamaja-logo.svg",
          company: "Viamaja",
        }}
        variant="centered"
      />
    </main>
  )
}
