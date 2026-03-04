import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { PrimaryCTA } from "@/components/patterns"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"
import { MessageSquare } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Wilmo — Get Started with AI Support",
  description: "Get in touch with the Wilmo team. Have questions about AI-powered customer support for your ecommerce store? We're here to help.",
  keywords: ["contact Wilmo", "AI customer support contact", "get in touch", "support inquiries"],
  openGraph: {
    title: "Contact Us | Wilmo",
    description: "Get in touch with the Wilmo team. Have questions about AI-powered customer support? We're here to help.",
    url: `${siteConfig.url}/contact`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Contact%20Us&description=Get%20in%20touch%20with%20the%20Wilmo%20team&type=contact`,
        width: 1200,
        height: 630,
        alt: "Contact Wilmo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Wilmo",
    description: "Get in touch with the Wilmo team. Have questions about AI-powered customer support? We're here to help.",
  },
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
}

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ]}
      />
      <Navigation />
      <main>
        <ContactHero />
        <ContactForm />
        <PrimaryCTA
          title="Ready to Transform Your Support?"
          description="See how Wilmo can automate your customer support and delight your customers."
          buttons={[
            { label: "Book a Demo", href: "/demo", showArrow: true },
            { label: "View Pricing", href: "/pricing", variant: "outline" },
          ]}
          icon={MessageSquare}
          background="grid"
          borderTop
        />
      </main>
      <Footer />
    </>
  )
}
