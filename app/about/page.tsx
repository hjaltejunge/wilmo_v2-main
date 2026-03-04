import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { AboutTeam } from "@/components/about/about-team"
import { AboutBackground } from "@/components/about/about-background"
import { AboutCTA } from "@/components/about/about-cta"
import { BreadcrumbSchema, PersonSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "About Wilmo — Our Mission to Automate Customer Support",
  description: "Meet the team behind Wilmo. We're on a mission to revolutionize customer support with AI-powered automation for e-commerce brands.",
  keywords: ["about Wilmo", "AI customer support team", "e-commerce support company", "customer service automation"],
  openGraph: {
    title: "About Us | Wilmo",
    description: "Meet the team behind Wilmo. We're on a mission to revolutionize customer support with AI.",
    url: `${siteConfig.url}/about`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=About%20Us&description=Meet%20the%20team%20behind%20Wilmo&type=about`,
        width: 1200,
        height: 630,
        alt: "About Wilmo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Wilmo",
    description: "Meet the team behind Wilmo. We're on a mission to revolutionize customer support with AI.",
  },
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
}

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ]}
      />
      <PersonSchema
        persons={[
          {
            name: "Villads Leth",
            jobTitle: "Founder & CEO",
            image: "/assets/team/villads-leth.webp",
            sameAs: ["https://www.linkedin.com/in/villads-leth/"],
          },
          {
            name: "Albert Overgaard",
            jobTitle: "Founding Sales",
            image: "/assets/team/albert-overgaard.webp",
            sameAs: ["https://www.linkedin.com/in/albert-overgaard-62a90630a/"],
          },
          {
            name: "Magnus Søndergaard",
            jobTitle: "Account Executive",
            image: "/assets/team/magnus-sondergaard.jpeg",
            sameAs: ["https://www.linkedin.com/in/magnuss%C3%B8ndergaard/"],
          },
          {
            name: "Lasse Osmann",
            jobTitle: "Sales & Content",
            image: "/assets/team/lasse-osmann.jpeg",
            sameAs: ["https://www.linkedin.com/in/lasse-osmann-1b6ab9243/"],
          },
          {
            name: "Lasse Markussen",
            jobTitle: "Sales Development",
            image: "/assets/team/lasse-markussen.jpeg",
            sameAs: ["https://www.linkedin.com/in/lasse-markussen-a60724291/"],
          },
        ]}
      />
      <Navigation />
      <main>
        <AboutHero />
        <AboutTeam />
        <AboutBackground />
        <AboutCTA />
      </main>
      <Footer />
    </>
  )
}
{/** */}