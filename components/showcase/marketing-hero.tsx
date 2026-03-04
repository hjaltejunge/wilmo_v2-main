"use client"

import { Palette, Download } from "lucide-react"

export function MarketingHero() {
  return (
    <section className="pt-8 pb-12 lg:pt-12 lg:pb-16 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
              <Palette className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Marketing Assets
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight">
            Brand Banners &<br />
            <span className="text-primary">Ad Creatives</span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            On-brand marketing assets ready to screenshot and use. Includes social media
            banners for LinkedIn, Twitter, Instagram, and Facebook, plus display ad formats
            for Google Ads and programmatic campaigns.
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Download className="w-4 h-4" />
            <span>Right-click any banner to save, or take a screenshot at the exact dimensions shown</span>
          </div>
        </div>
      </div>
    </section>
  )
}
