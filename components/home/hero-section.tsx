import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LazyChatDemo } from "./lazy-chat-demo"

// ============================================================================
// HERO SECTION
// ============================================================================

export function HeroSection() {
  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Minimal background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 w-px h-96 bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="absolute top-40 right-1/3 w-px h-64 bg-gradient-to-b from-transparent via-border to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <Link href="/cases/viamaja" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-secondary border border-border text-sm font-medium mb-8 hover:border-primary/50 hover:bg-secondary/80 transition-colors">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
            </span>
            <span className="text-muted-foreground">Viamaja automates <span className="text-foreground font-semibold">78%</span> of tickets with Wilmo</span>
          </Link>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground leading-[1.1]">
          Ecommerce Support
            <br />
            <span className="text-primary">on Autopilot</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Resolve refunds, shipping, and product questions 24/7 with AI agents that integrate with your current setup
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/demo">
              <Button size="lg" className="gap-2">
                Book a Demo
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Visual - Interactive Chat Demo (lazy-loaded) */}
        <div className="mt-14 lg:mt-16">
          <div className="relative mx-auto max-w-5xl">
            <LazyChatDemo />
          </div>
        </div>
      </div>
    </section>
  )
}
