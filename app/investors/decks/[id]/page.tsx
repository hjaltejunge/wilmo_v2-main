import { notFound } from "next/navigation"
import { Metadata } from "next"
import { getDeck, getAllDeckIds } from "@/lib/investor-decks"
import { getSlidesByIds } from "@/lib/slides-registry"
import { InvestorDeckViewer } from "@/components/showcase/investor-deck-viewer"
import { siteConfig } from "@/lib/seo-config"

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const ids = getAllDeckIds()
  return ids.map((id) => ({ id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const deck = getDeck(id)

  if (!deck) {
    return {
      title: "Deck Not Found | Wilmo",
    }
  }

  return {
    title: `${deck.title} | Wilmo`,
    description: deck.description,
    keywords: ["Wilmo investor deck", "AI customer support", deck.title],
    robots: { index: false, follow: false },
    openGraph: {
      title: deck.title,
      description: deck.description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${deck.title} | Wilmo`,
      description: deck.description,
    },
    alternates: {
      canonical: `${siteConfig.url}/investors/decks/${id}`,
    },
  }
}

export default async function InvestorDeckPage({ params }: PageProps) {
  const { id } = await params
  const deck = getDeck(id)

  if (!deck) {
    notFound()
  }

  const slides = getSlidesByIds(deck.slideIds)

  if (slides.length === 0) {
    notFound()
  }

  return <InvestorDeckViewer deck={deck} slides={slides} />
}
