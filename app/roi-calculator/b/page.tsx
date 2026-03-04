import type { Metadata } from "next"
import { ROIFunnel } from "@/components/roi-funnel"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Transform Your Customer Support | Wilmo ROI Calculator",
  description: "Deliver instant, 24/7 support that delights customers while cutting costs. See what AI can do for your business.",
  openGraph: {
    title: "Transform Your Customer Support | Wilmo ROI Calculator",
    description: "Deliver instant, 24/7 support that delights customers while cutting costs.",
    url: `${siteConfig.url}/roi-calculator/b`,
  },
}

export default function ROICalculatorVariantBPage() {
  return (
    <main className="min-h-screen bg-background">
      <ROIFunnel variantId="b" />
    </main>
  )
}
