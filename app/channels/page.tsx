import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ChannelsHero } from "@/components/channels/channels-hero"
import { ChannelSection } from "@/components/channels/channel-section"
import { ChannelsCapabilities } from "@/components/channels/channels-capabilities"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Support Channels — Omnichannel AI Customer Service",
  description:
    "Deliver AI-powered customer support across Chat, Email, Phone, Instagram, Facebook, and Trustpilot. Full feature parity across every channel, one unified platform.",
  keywords: [
    "AI customer support channels",
    "omnichannel support",
    "live chat support",
    "email automation",
    "AI phone support",
    "social media customer service",
  ],
  openGraph: {
    title: "Channels | Wilmo",
    description:
      "AI-powered support across Chat, Email, and more. Full feature parity, one platform.",
    url: `${siteConfig.url}/channels`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Channels&description=AI%20support%20across%20every%20channel&type=channels`,
        width: 1200,
        height: 630,
        alt: "Wilmo Channels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Channels | Wilmo",
    description:
      "AI-powered support across Chat, Email, and more. Full feature parity, one platform.",
  },
  alternates: {
    canonical: `${siteConfig.url}/channels`,
  },
}

export default function ChannelsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Channels", url: "/channels" },
        ]}
      />
      <Navigation />
      <main>
        <ChannelsHero />
        <ChannelSection channel="chat" />
        <ChannelSection channel="email" reverse />
        <ChannelSection channel="phone" />
        <ChannelSection channel="instagram" reverse />
        <ChannelSection channel="facebook" />
        <ChannelSection channel="trustpilot" reverse />
        <ChannelsCapabilities />
        <BookDemoCTA
          title="Ready to go omnichannel?"
          description="See how Wilmo delivers seamless AI support across Chat and Email today, with Instagram, Facebook, Trustpilot, and Phone coming soon."
        />
      </main>
      <Footer />
    </>
  )
}
