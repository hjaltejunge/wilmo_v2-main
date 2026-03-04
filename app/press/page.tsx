import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { NewsHero } from "@/components/press/news-hero"
import { NewsList } from "@/components/press/news-list"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"
import { getAllNewsEntries } from "@/lib/news-data"

export const metadata: Metadata = {
  title: "News & Changelog — Product Updates and Announcements",
  description: "Stay up to date with the latest Wilmo news, product updates, and company announcements. See what's new in AI customer support.",
  keywords: ["Wilmo news", "Wilmo changelog", "AI customer support news", "product updates", "announcements"],
  openGraph: {
    title: "News & Changelog | Wilmo",
    description: "Stay up to date with the latest Wilmo news, product updates, and company announcements.",
    url: `${siteConfig.url}/press`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=News%20%26%20Changelog&description=Latest%20news%20and%20updates%20from%20Wilmo&type=default`,
        width: 1200,
        height: 630,
        alt: "Wilmo News & Changelog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "News & Changelog | Wilmo",
    description: "Stay up to date with the latest Wilmo news, product updates, and company announcements.",
  },
  alternates: {
    canonical: `${siteConfig.url}/press`,
  },
}

export default function PressPage() {
  const entries = getAllNewsEntries()

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "News", url: "/press" },
        ]}
      />
      <Navigation />
      <main>
        <NewsHero />
        <NewsList entries={entries} />
      </main>
      <Footer />
    </>
  )
}
