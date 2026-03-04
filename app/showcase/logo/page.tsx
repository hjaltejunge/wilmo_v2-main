import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Logo Showcase | Wilmo",
  description: "Browse all Wilmo logo variants and wordmarks.",
  robots: {
    index: false,
    follow: false,
  },
}

const logos = [
  { src: "/wilmo-logo.png", label: "Logo" },
  { src: "/wilmo_logo_wordmark.png", label: "Wordmark" },
  { src: "/wilmo_logo_wordmark_v2.png", label: "Wordmark v2" },
  { src: "/wilmo_logo_wordmark_v3.png", label: "Wordmark v3" },
  { src: "/wilmo_logo_wordmark_white_bg.png", label: "Wordmark (White BG)" },
  { src: "/wilmo_logo_wordmark_lightning.png", label: "Wordmark Lightning" },
  { src: "/wilmo_logo_wordmark_lightning_v2.png", label: "Wordmark Lightning v2" },
  { src: "/wilmo_logo_wordmark_lightning_v3.png", label: "Wordmark Lightning v3" },
  { src: "/willmo_full_v1.png", label: "Full v1" },
  { src: "/willmo_full_v2.png", label: "Full v2" },
]

export default function LogoShowcasePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <section className="pt-32 pb-8 lg:pt-40 lg:pb-12 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/showcase"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Showcase
            </Link>
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Brand Assets
              </span>
              <h1 className="mt-3 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground">
                Logo Variants
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                All Wilmo logo variants shown on light and dark backgrounds.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8">
              {logos.map((logo) => (
                <div key={logo.src} className="border border-border rounded-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-border bg-secondary">
                    <p className="text-sm font-medium text-foreground">{logo.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{logo.src}</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="flex items-center justify-center p-12 bg-white">
                      <Image
                        src={logo.src}
                        alt={logo.label}
                        width={240}
                        height={80}
                        className="h-16 w-auto object-contain"
                      />
                    </div>
                    <div className="flex items-center justify-center p-12 bg-[#1a1a2e] border-t md:border-t-0 md:border-l border-border">
                      <Image
                        src={logo.src}
                        alt={logo.label}
                        width={240}
                        height={80}
                        className="h-16 w-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
