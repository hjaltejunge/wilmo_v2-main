import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig, truncateDescription } from "@/lib/seo-config"
import { integrations } from "@/lib/integrations-data"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "OG Images | Wilmo",
  description:
    "Preview Open Graph images used for social media sharing across all Wilmo pages.",
  robots: {
    index: false,
    follow: false,
  },
}

interface OgImage {
  label: string
  path: string
  title: string
  description: string
  type: string
}

const mainPages: OgImage[] = [
  {
    label: "Homepage",
    path: "/",
    title: "Wilmo",
    description: "AI-powered customer support for e-commerce",
    type: "default",
  },
  {
    label: "Case Studies",
    path: "/cases",
    title: "Case Studies",
    description: "Real results from real customers",
    type: "case-study",
  },
  {
    label: "Integrations",
    path: "/integrations",
    title: "Integrations",
    description: "Connect with 30+ e-commerce platforms and tools",
    type: "integration",
  },
  {
    label: "Pricing",
    path: "/pricing",
    title: "Pricing",
    description: "Simple, transparent pricing for AI customer support",
    type: "pricing",
  },
  {
    label: "Product",
    path: "/product",
    title: "Product",
    description: "AI-powered customer support for e-commerce",
    type: "product",
  },
  {
    label: "Academy",
    path: "/academy",
    title: "Wilmo Academy",
    description: "Guides and tutorials for AI customer support",
    type: "guide",
  },
  {
    label: "About",
    path: "/about",
    title: "About Us",
    description: "Meet the team behind Wilmo",
    type: "about",
  },
  {
    label: "Contact",
    path: "/contact",
    title: "Contact Us",
    description: "Get in touch with the Wilmo team",
    type: "contact",
  },
  {
    label: "Demo",
    path: "/demo",
    title: "Book a Demo",
    description: "See Wilmo AI in action",
    type: "demo",
  },
  {
    label: "Channels",
    path: "/channels",
    title: "Channels",
    description: "AI support across every channel",
    type: "channels",
  },
  {
    label: "Press",
    path: "/press",
    title: "News & Changelog",
    description: "Latest news and updates from Wilmo",
    type: "default",
  },
]

const caseStudies: OgImage[] = [
  {
    label: "Viamaja",
    path: "/cases/viamaja",
    title: "Viamaja Case Study",
    description: "78% Autopilot \u2022 1.2M DKK Saved/Year",
    type: "case-study",
  },
]

// Generate integration OG images from registry
const integrationPages: OgImage[] = integrations.map((integration) => {
  const title = integration.migration
    ? `Migrate from ${integration.name} to Wilmo`
    : `${integration.name} Integration`
  return {
    label: integration.name,
    path: `/integrations/${integration.slug}`,
    title,
    description: truncateDescription(integration.longDescription, 120),
    type: "integration",
  }
})

function getOgUrl(item: OgImage) {
  return `/api/og?title=${encodeURIComponent(item.title)}&description=${encodeURIComponent(item.description)}&type=${item.type}`
}

function OgImageCard({ item }: { item: OgImage }) {
  return (
    <div className="bg-card border border-border rounded-sm overflow-hidden">
      <div className="relative aspect-[1200/630] bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getOgUrl(item)}
          alt={`OG image for ${item.label}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              {item.label}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {siteConfig.url}
              {item.path} &middot; type={item.type}
            </p>
          </div>
          <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-sm">
            1200 &times; 630
          </span>
        </div>
      </div>
    </div>
  )
}

export default function OgShowcasePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Showcase", url: "/showcase" },
          { name: "OG Images", url: "/showcase/og" },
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
                  <BreadcrumbPage>OG Images</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>

        {/* Hero */}
        <section className="pt-8 pb-12 lg:pt-12 lg:pb-16 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Social Previews
              </span>
              <h1 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
                OG Images
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Open Graph preview images shown when Wilmo pages are shared on
                social media, Slack, Discord, and other platforms. Each page has
                a unique gradient and branded design.
              </p>
            </div>
          </div>
        </section>

        {/* Main Pages */}
        <section className="py-12 lg:py-16 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Main Pages
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-serif font-medium tracking-tight text-foreground">
                Site Pages
              </h2>
              <p className="mt-2 text-muted-foreground">
                Core website pages with unique gradient themes.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {mainPages.map((item) => (
                <OgImageCard key={item.path} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-12 lg:py-16 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Case Studies
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-serif font-medium tracking-tight text-foreground">
                Customer Stories
              </h2>
              <p className="mt-2 text-muted-foreground">
                Individual case study pages with the case-study gradient.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {caseStudies.map((item) => (
                <OgImageCard key={item.path} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Integrations
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-serif font-medium tracking-tight text-foreground">
                Integration &amp; Migration Pages
              </h2>
              <p className="mt-2 text-muted-foreground">
                {integrationPages.length} integration and migration pages, all
                using the integration gradient.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {integrationPages.map((item) => (
                <OgImageCard key={item.path} item={item} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
