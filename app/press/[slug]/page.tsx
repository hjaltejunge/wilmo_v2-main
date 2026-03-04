import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { NewsContent } from "@/components/press/news-content"
import { ArticleSchema, BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"
import { getNewsEntryBySlug, getAllNewsSlugs } from "@/lib/news-data"
import { ArrowLeft } from "lucide-react"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllNewsSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = getNewsEntryBySlug(slug)

  if (!entry) {
    return {
      title: "Not Found",
    }
  }

  return {
    title: entry.title,
    description: entry.excerpt,
    keywords: ["Wilmo news", entry.category, "AI customer support"],
    openGraph: {
      title: `${entry.title} | Wilmo`,
      description: entry.excerpt,
      url: `${siteConfig.url}/press/${slug}`,
      type: "article",
      publishedTime: entry.date,
      images: [
        {
          url: `${siteConfig.url}/api/og?title=${encodeURIComponent(entry.title)}&description=${encodeURIComponent(entry.excerpt)}&type=default`,
          width: 1200,
          height: 630,
          alt: entry.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} | Wilmo`,
      description: entry.excerpt,
    },
    alternates: {
      canonical: `${siteConfig.url}/press/${slug}`,
    },
  }
}

export default async function NewsEntryPage({ params }: Props) {
  const { slug } = await params
  const entry = getNewsEntryBySlug(slug)

  if (!entry) {
    notFound()
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "News", url: "/press" },
          { name: entry.title, url: `/press/${slug}` },
        ]}
      />
      <ArticleSchema
        headline={entry.title}
        description={entry.excerpt}
        datePublished={entry.date}
        image={entry.image}
        url={`/press/${slug}`}
      />
      <Navigation />
      <main>
        <article className="pt-32 lg:pt-40 pb-16 lg:pb-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/press"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to News
            </Link>
            <NewsContent entry={entry} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
