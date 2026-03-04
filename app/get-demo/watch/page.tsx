import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WatchDemoContent } from "@/components/lead-capture/watch-demo-content"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Watch Demo — See AI Customer Support in Action | Wilmo",
  description: "Watch the complete Wilmo product demo and see how AI agents handle real customer conversations. Book a personalized walkthrough for your business.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Watch Demo | Wilmo",
    description: "See Wilmo AI in action. Watch the full product demo.",
    url: `${siteConfig.url}/get-demo/watch`,
  },
}

export default function WatchDemoPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Watch Demo", url: "/get-demo/watch" },
        ]}
      />
      <Navigation />
      <main>
        <WatchDemoContent />
        <BookDemoCTA 
          title="Ready to see it in your store?"
          description="Book a personalized demo and we'll show you exactly how Wilmo can automate your customer support."
        />
      </main>
      <Footer />
    </>
  )
}
