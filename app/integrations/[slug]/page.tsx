import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { IntegrationHero } from "@/components/integrations/integration-hero"
import { IntegrationFeatures } from "@/components/integrations/integration-features"
import { WhyWilmo } from "@/components/integrations/why-wilmo"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { getIntegrationBySlug, integrations } from "@/lib/integrations-data"
import { siteConfig, truncateDescription } from "@/lib/seo-config"

interface IntegrationPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return integrations.map((integration) => ({
    slug: integration.slug,
  }))
}

export async function generateMetadata({ params }: IntegrationPageProps): Promise<Metadata> {
  const { slug } = await params
  const integration = getIntegrationBySlug(slug)

  if (!integration) {
    return {
      title: "Integration Not Found",
      robots: { index: false, follow: false },
    }
  }

  const title = integration.migration
    ? `Migrate from ${integration.name} to Wilmo`
    : `${integration.name} Integration`

  const description = truncateDescription(integration.longDescription, 160)
  const ogType = integration.migration ? "migration" : "integration"

  return {
    title,
    description,
    keywords: [
      `${integration.name} integration`,
      `${integration.name} Wilmo`,
      `${integration.name} AI support`,
      `connect ${integration.name}`,
      integration.migration ? `migrate from ${integration.name}` : `${integration.name} automation`,
    ],
    openGraph: {
      title: `${title} | Wilmo`,
      description,
      url: `${siteConfig.url}/integrations/${slug}`,
      images: [
        {
          url: `${siteConfig.url}/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(integration.description)}&type=integration`,
          width: 1200,
          height: 630,
          alt: `${integration.name} Integration with Wilmo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Wilmo`,
      description,
    },
    alternates: {
      canonical: `${siteConfig.url}/integrations/${slug}`,
    },
  }
}

export default async function IntegrationPage({ params }: IntegrationPageProps) {
  const { slug } = await params
  const integration = getIntegrationBySlug(slug)

  if (!integration) {
    notFound()
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Integrations", url: "/integrations" },
          { name: integration.name, url: `/integrations/${slug}` },
        ]}
      />
      <Navigation />
      <main>
        <IntegrationHero integration={integration} />
        <IntegrationFeatures integration={integration} />
        {integration.category === "migrations" && <WhyWilmo />}
        <BookDemoCTA />
      </main>
      <Footer />
    </>
  )
}
