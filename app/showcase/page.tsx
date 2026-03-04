import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowRight, Palette, Presentation, Megaphone, BookOpen, Image, Shapes } from "lucide-react"

export const metadata: Metadata = {
  title: "Showcase | Wilmo",
  description: "Explore Wilmo's component library, marketing assets, and investor presentation slides.",
  robots: {
    index: false,
    follow: false,
  },
}

const showcaseLinks = [
  {
    title: "Components",
    description: "Browse the UI component library, patterns, and page sections used throughout the site.",
    href: "/showcase/components",
    icon: Palette,
  },
  {
    title: "Slides",
    description: "View and customize investor presentation slides. Build your own deck from our slide library.",
    href: "/showcase/slides",
    icon: Presentation,
  },
  {
    title: "Marketing",
    description: "Download marketing banners and assets for social media and display advertising.",
    href: "/showcase/marketing",
    icon: Megaphone,
  },
  {
    title: "Knowledge",
    description: "Browse documentation and design specifications. Reference guides for building and maintaining the platform.",
    href: "/showcase/knowledge",
    icon: BookOpen,
  },
  {
    title: "Logos",
    description: "Browse all Wilmo logo variants and wordmarks on light and dark backgrounds.",
    href: "/showcase/logo",
    icon: Shapes,
  },
  {
    title: "OG Images",
    description: "Preview Open Graph images used for social media sharing across all pages.",
    href: "/showcase/og",
    icon: Image,
  },
]

export default function ShowcasePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-8 lg:pt-40 lg:pb-12 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Internal Tools
              </span>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground">
                Showcase
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Explore our component library, investor slides, and marketing assets. Use these
                resources as references when building new pages or creating marketing materials.
              </p>
            </div>
          </div>
        </section>

        {/* Cards Section */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {showcaseLinks.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group relative flex flex-col p-6 bg-card border border-border rounded-sm hover:border-primary/50 hover:bg-secondary/30 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">{item.title}</h2>
                    </div>
                    <p className="text-muted-foreground flex-1">
                      {item.description}
                    </p>
                    <div className="mt-4 flex items-center text-sm font-medium text-primary">
                      View {item.title.toLowerCase()}
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
