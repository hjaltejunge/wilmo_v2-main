import type { Metadata } from "next"
import { DemoLanding } from "@/components/lead-capture"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Stop Losing Sales to Slow Support — Watch the Demo | Wilmo",
  description: "Slow customer support is costing you sales. See how AI agents respond in seconds, not hours. Watch the demo.",
  openGraph: {
    title: "Stop Losing Sales to Slow Support | Wilmo",
    description: "Slow customer support is costing you sales. See how AI agents respond in seconds.",
    url: `${siteConfig.url}/get-demo/v2`,
  },
}

export default function GetDemoV2Page() {
  return (
    <main className="min-h-screen bg-background">
      <DemoLanding
        label="Free Demo"
        headline="Stop Losing Sales"
        headlineHighlight="to Slow Support"
        subheadline="Every hour a customer waits for a response, you lose 10% chance of a sale. Watch how our AI agents respond in seconds—not hours—and keep customers buying."
        benefits={[
          "Respond in under 30 seconds",
          "Never miss a question",
          "Convert more browsers to buyers",
        ]}
        variant="split"
      />
    </main>
  )
}
