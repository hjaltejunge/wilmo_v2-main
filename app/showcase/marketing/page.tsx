import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MarketingHero } from "@/components/showcase/marketing-hero"
import { LinkedInBanners } from "@/components/showcase/linkedin-banners"
import { TwitterBanners } from "@/components/showcase/twitter-banners"
import { InstagramBanners } from "@/components/showcase/instagram-banners"
import { FacebookBanners } from "@/components/showcase/facebook-banners"
import { DisplayAds } from "@/components/showcase/display-ads"
import { EmailTemplates } from "@/components/showcase/email-templates"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "Marketing Assets | Wilmo",
  description: "Marketing banners and assets for Wilmo - AI-powered customer support for e-commerce.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function MarketingShowcasePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Showcase", url: "/showcase" },
          { name: "Marketing", url: "/showcase/marketing" },
        ]}
      />
      <Navigation />
      <main className="min-h-screen">
        {/* Breadcrumb */}
        <div className="pt-24 lg:pt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/showcase">Showcase</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Marketing</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
        <MarketingHero />
        <EmailTemplates />
        <LinkedInBanners />
        <TwitterBanners />
        <InstagramBanners />
        <FacebookBanners />
        <DisplayAds />
      </main>
      <Footer />
    </>
  )
}
