"use client"

import { ArrowLeft, BookOpen } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Integration } from "@/lib/integrations-data"
import { IntegrationIcon } from "./integration-icon"

interface IntegrationHeroProps {
  integration: Integration
}

export function IntegrationHero({ integration }: IntegrationHeroProps) {
  return (
    <section className="pt-28 pb-16 lg:pt-36 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <Link
            href="/integrations"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Integrations
          </Link>
        </div>

        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-sm bg-card border border-border flex items-center justify-center overflow-hidden">
              {integration.logo ? (
                <Image
                  src={integration.logo}
                  alt={`${integration.name} logo`}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              ) : (
                <IntegrationIcon name={integration.iconName} className="w-8 h-8 text-primary" />
              )}
            </div>
            {integration.migration && (
              <span className="px-2 py-1 rounded bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider">
                Migration
              </span>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground">
            {integration.name}
          </h1>

          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            {integration.longDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-secondary border border-border text-sm">
              <span className="text-muted-foreground">Category:</span>
              <span className="font-medium text-foreground capitalize">
                {integration.category}
              </span>
            </span>

            {integration.guideContent && (
              <Link
                href={`/academy/${integration.guideContent}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-primary/10 border border-primary/20 text-sm text-primary hover:bg-primary/20 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span className="font-medium">View Setup Guide</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
