import type { Metadata } from "next"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Investor Deck | Wilmo",
  description: "Explore Wilmo's investor presentation. AI-powered customer support for e-commerce with 78% automation rate and proven ROI.",
  keywords: ["Wilmo investment", "AI customer support", "e-commerce automation", "investor presentation", "startup pitch deck"],
  openGraph: {
    title: "Investor Deck | Wilmo",
    description: "AI-powered customer support for e-commerce with 78% automation rate and proven ROI.",
    url: `${siteConfig.url}/showcase/slides`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Investor%20Deck&description=AI%20Customer%20Support%20for%20E-commerce&type=default`,
        width: 1200,
        height: 630,
        alt: "Wilmo Investor Deck",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Investor Deck | Wilmo",
    description: "AI-powered customer support for e-commerce with 78% automation rate.",
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function ShowcaseSlidesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
