import type { Metadata } from "next"
import { DemoLanding } from "@/components/lead-capture"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "See How Top Brands Automate Support — Watch the Demo | Wilmo",
  description: "Leading e-commerce brands are using AI to handle 90% of support tickets automatically. Watch the demo to see how.",
  openGraph: {
    title: "See How Top Brands Automate Support | Wilmo",
    description: "Leading e-commerce brands are using AI to handle 90% of support tickets automatically.",
    url: `${siteConfig.url}/get-demo/v3`,
  },
}

export default function GetDemoV3Page() {
  return (
    <main className="min-h-screen bg-background">
      <DemoLanding
        label="See It In Action"
        headline="See How Top E-commerce Brands"
        headlineHighlight="Automate 90% of Support"
        subheadline="From order tracking to returns—watch how AI handles the conversations that used to take hours of your team's time. No coding required."
        benefits={[
          "Used by 100+ brands",
          "90% automation rate",
          "Live in under 1 hour",
        ]}
        variant="centered"
      />
    </main>
  )
}
