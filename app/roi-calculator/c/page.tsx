import type { Metadata } from "next"
import { ROIFunnel } from "@/components/roi-funnel"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Stop Losing Customers to Slow Support | Wilmo ROI Calculator",
  description: "Every unanswered ticket is a lost sale. Calculate how much your current support is really costing you.",
  openGraph: {
    title: "Stop Losing Customers to Slow Support | Wilmo ROI Calculator",
    description: "Every unanswered ticket is a lost sale. Calculate how much your current support is really costing you.",
    url: `${siteConfig.url}/roi-calculator/c`,
  },
}

export default function ROICalculatorVariantCPage() {
  return (
    <main className="min-h-screen bg-background">
      <ROIFunnel variantId="c" />
    </main>
  )
}
