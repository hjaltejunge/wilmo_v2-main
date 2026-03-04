import type { Metadata } from "next"
import { ROIFunnel } from "@/components/roi-funnel"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "ROI Calculator - See Your Savings with AI Support | Wilmo",
  description: "Calculate exactly how much you could save by switching to AI-powered customer support. Get a personalized cost analysis in 30 seconds.",
  openGraph: {
    title: "ROI Calculator - See Your Savings with AI Support | Wilmo",
    description: "Calculate exactly how much you could save by switching to AI-powered customer support.",
    url: `${siteConfig.url}/roi-calculator`,
  },
}

export default function ROICalculatorPage() {
  return (
    <main className="min-h-screen bg-background">
      <ROIFunnel variantId="a" />
    </main>
  )
}
