import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { DemoVideo } from "@/components/demo/demo-video"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Book a Demo — See AI Customer Support in Action",
  description: "See Wilmo AI in action. Watch our product demo and book a personalized walkthrough to transform your e-commerce customer support.",
  keywords: ["Wilmo demo", "AI support demo", "e-commerce customer service demo", "product walkthrough"],
  openGraph: {
    title: "Book a Demo | Wilmo",
    description: "See Wilmo AI in action. Book a personalized demo today.",
    url: `${siteConfig.url}/demo`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Book%20a%20Demo&description=See%20Wilmo%20AI%20in%20action&type=demo`,
        width: 1200,
        height: 630,
        alt: "Wilmo Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Demo | Wilmo",
    description: "See Wilmo AI in action. Book a personalized demo today.",
  },
  alternates: {
    canonical: `${siteConfig.url}/demo`,
  },
}

export default function DemoPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Book a Demo", url: "/demo" },
        ]}
      />
      <Navigation />
      <main>
        <DemoVideo />
        <BookDemoCTA title="See how Wilmo can transform your support" />
      </main>
      <Footer />
    </>
  )
}
