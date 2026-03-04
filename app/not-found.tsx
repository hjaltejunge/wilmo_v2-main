import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Zap, CreditCard, Puzzle, Play } from "lucide-react"

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              {/* 404 Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-secondary border border-border text-sm font-medium mb-8">
                <span className="text-muted-foreground">Error</span>
                <span className="text-foreground font-semibold">404</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground">
                Page Not Found
              </h1>

              {/* Description */}
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                The page you&apos;re looking for doesn&apos;t exist or has been moved.
                Let&apos;s get you back on track.
              </p>

              {/* CTAs */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/">
                    <Home className="w-4 h-4" />
                    Back to Home
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="gap-2">
                  <Link href="/contact">
                    Contact Support
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Helpful Links */}
            <div className="mt-20 max-w-4xl mx-auto">
              <p className="text-sm font-medium text-muted-foreground text-center mb-6">
                Or explore these popular destinations
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-border rounded-sm overflow-hidden">
                {[
                  {
                    href: "/product",
                    label: "Product",
                    description: "Discover AI-powered support that actually works",
                    icon: Zap,
                  },
                  {
                    href: "/pricing",
                    label: "Pricing",
                    description: "Transparent plans that scale with you",
                    icon: CreditCard,
                  },
                  {
                    href: "/integrations",
                    label: "Integrations",
                    description: "Connect Shopify, Zendesk & 30+ tools",
                    icon: Puzzle,
                  },
                  {
                    href: "/demo",
                    label: "Demo",
                    description: "See Wilmo handle real support tickets",
                    icon: Play,
                  },
                ].map((link, i) => {
                  const Icon = link.icon
                  // Border classes for responsive grid: 1-col mobile, 2-col sm, 4-col lg
                  const borderClasses = [
                    "border-b sm:border-r lg:border-b-0",           // 0: bottom + right
                    "border-b lg:border-b-0 lg:border-r",           // 1: bottom, right on lg
                    "border-b sm:border-b-0 sm:border-r lg:border-r", // 2: bottom on mobile, right on sm+
                    "",                                              // 3: no borders
                  ][i]
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`group p-6 hover:bg-secondary/50 transition-all border-border ${borderClasses}`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-sm font-semibold text-foreground">{link.label}</span>
                        <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{link.description}</p>
                        <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          Explore <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
