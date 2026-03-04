import type { Metadata } from "next"
import { LinkedInLanding } from "@/components/linkedin"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Book a Demo — AI Customer Support for E-commerce | Wilmo",
  description:
    "See how leading e-commerce brands automate 78% of customer support with Wilmo AI. Book your free 30-minute demo today.",
  keywords: [
    "AI customer support",
    "e-commerce automation",
    "customer service AI",
    "support automation",
    "demo booking",
  ],
  openGraph: {
    title: "Book a Demo | Wilmo AI",
    description:
      "Automate 78% of your customer support. See Wilmo AI in action.",
    url: `${siteConfig.url}/linkedin`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Automate%2078%25%20of%20Support&description=Book%20your%20free%20demo&type=linkedin`,
        width: 1200,
        height: 630,
        alt: "Wilmo AI Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Demo | Wilmo AI",
    description:
      "Automate 78% of your customer support. Book your free demo today.",
  },
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${siteConfig.url}/linkedin`,
  },
}

export default function LinkedInPage() {
  return <LinkedInLanding />
}
