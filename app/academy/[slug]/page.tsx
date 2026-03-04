import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AcademyGuideHero } from "@/components/academy/academy-guide-hero"
import { AcademyGuideContent } from "@/components/academy/academy-guide-content"
import { BookDemoCTA } from "@/components/features/book-demo-cta"
import { ArticleSchema, BreadcrumbSchema, HowToSchema } from "@/components/seo/structured-data"
import { getGuideContent, getAllGuideSlugs } from "@/lib/get-guide-content"
import { getIntegrationBySlug, getVideoUrlBySlug, type Integration } from "@/lib/integrations-data"
import { siteConfig, truncateDescription } from "@/lib/seo-config"

interface AcademyGuidePageProps {
  params: Promise<{ slug: string }>
}

// Guide metadata for non-integration guides
const guideMetadata: Record<string, { name: string; description: string; iconName: string }> = {
  features: {
    name: "Wilmo Features",
    description: "Learn about all the powerful features Wilmo offers for AI customer support. Discover how to leverage automation, analytics, and integrations to deliver exceptional customer experiences.",
    iconName: "Settings",
  },
  "account-setup": {
    name: "Account Setup",
    description: "Get started with Wilmo by setting up your account and team. This guide walks you through the initial configuration, user management, and essential settings.",
    iconName: "User",
  },
  inbox: {
    name: "Create an Inbox",
    description: "Create an inbox to group and display tickets. Group tickets by status, priority, assignee, and more.",
    iconName: "Mail",
  },
  "auto-reply": {
    name: "Setup Auto Reply",
    description: "Automatically send a response when new customers contact you via email. Customizable auto reply messages.",
    iconName: "Settings",
  },
  "invite-team-member": {
    name: "Invite Team Members",
    description: "Manage who has access to your team. Invite team members, resend invitations and more.",
    iconName: "User",
  },
  signatures: {
    name: "Setup Signatures",
    description: "Append a personal signature to emails you send to customers. Customizable signatures, signature preview and more.",
    iconName: "Settings",
  },
  translation: {
    name: "Setup Translation",
    description: "Receive tickets in your preferred language. Target languages, personal translations and more.",
    iconName: "Settings",
  },
  tags: {
    name: "Tags",
    description: "Manage tags and backfill historical data with AI prompts for automated ticket classification.",
    iconName: "Tag",
  },
  "external-email": {
    name: "External Email",
    description: "Send emails to customers directly from Wilmo without replying to an existing conversation.",
    iconName: "Send",
  },
}

export async function generateStaticParams() {
  const slugs = getAllGuideSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: AcademyGuidePageProps): Promise<Metadata> {
  const { slug } = await params

  // Check if it's a known guide
  if (guideMetadata[slug]) {
    const guide = guideMetadata[slug]
    return {
      title: `${guide.name} Guide`,
      description: truncateDescription(guide.description, 160),
      keywords: [`${guide.name} guide`, "Wilmo tutorial", "AI support setup", "customer service guide"],
      openGraph: {
        title: `${guide.name} Guide | Wilmo Academy`,
        description: truncateDescription(guide.description, 160),
        url: `${siteConfig.url}/academy/${slug}`,
        type: "article",
        images: [
          {
            url: `${siteConfig.url}/api/og?title=${encodeURIComponent(guide.name + " Guide")}&description=${encodeURIComponent(guide.description.slice(0, 80))}&type=guide`,
            width: 1200,
            height: 630,
            alt: `${guide.name} Guide`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${guide.name} Guide | Wilmo Academy`,
        description: truncateDescription(guide.description, 160),
      },
      alternates: {
        canonical: `${siteConfig.url}/academy/${slug}`,
      },
    }
  }

  // Check if it's an integration guide
  const integration = getIntegrationBySlug(slug)
  if (integration) {
    const title = `${integration.name} Setup Guide`
    const description = `Learn how to connect and configure ${integration.name} with Wilmo for AI-powered customer support.`
    return {
      title,
      description,
      keywords: [`${integration.name} setup`, `${integration.name} guide`, `${integration.name} Wilmo`, "integration tutorial"],
      openGraph: {
        title: `${title} | Wilmo Academy`,
        description,
        url: `${siteConfig.url}/academy/${slug}`,
        type: "article",
        images: [
          {
            url: `${siteConfig.url}/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent("Step-by-step setup guide")}&type=guide`,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${title} | Wilmo Academy`,
        description,
      },
      alternates: {
        canonical: `${siteConfig.url}/academy/${slug}`,
      },
    }
  }

  // Fallback for unknown guides
  const formattedName = slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ")
  return {
    title: `${formattedName} Guide`,
    description: `Setup guide for ${formattedName} in Wilmo.`,
    alternates: {
      canonical: `${siteConfig.url}/academy/${slug}`,
    },
  }
}

export default async function AcademyGuidePage({ params }: AcademyGuidePageProps) {
  const { slug } = await params

  // Try to get guide content
  const guideContent = getGuideContent(slug)

  if (!guideContent) {
    notFound()
  }

  // Check if it's an integration guide
  const integration = getIntegrationBySlug(slug)

  // Check if it's a general guide
  const generalGuide = guideMetadata[slug]

  // Get the video URL for this guide
  const videoUrl = getVideoUrlBySlug(slug)

  // Build guide info for the hero
  const guideInfo: {
    name: string
    description: string
    logo?: string | null
    iconName?: string
    category?: string
  } = integration
    ? {
        name: integration.name,
        description: integration.longDescription,
        logo: integration.logo,
        iconName: integration.iconName,
        category: integration.category,
      }
    : generalGuide
    ? {
        name: generalGuide.name,
        description: generalGuide.description,
        iconName: generalGuide.iconName,
        category: "guide",
      }
    : {
        name: slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " "),
        description: "Setup guide for " + slug,
        category: "guide",
      }

  const articleTitle = integration
    ? `${integration.name} Setup Guide`
    : generalGuide
    ? `${generalGuide.name} Guide`
    : `${guideInfo.name} Guide`

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Academy", url: "/academy" },
          { name: guideInfo.name, url: `/academy/${slug}` },
        ]}
      />
      <ArticleSchema
        headline={articleTitle}
        description={truncateDescription(guideInfo.description, 160)}
        url={`/academy/${slug}`}
      />
      <Navigation />
      <main>
        <AcademyGuideHero guideInfo={guideInfo} videoUrl={videoUrl} />
        <AcademyGuideContent guideContent={guideContent} />
        <BookDemoCTA />
      </main>
      <Footer />
    </>
  )
}
