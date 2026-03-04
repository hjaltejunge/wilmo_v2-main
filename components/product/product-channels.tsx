"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ChannelsTable } from "@/components/features/channels-table"

export function ProductChannels() {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Channels</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
            Meet your customers where they are
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Full feature parity across channels. No compromises.
          </p>
        </div>

        <ChannelsTable showUpcoming className="max-w-4xl mx-auto" />

        <div className="mt-8 text-center">
          <Link
            href="/channels"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            See all channels
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
