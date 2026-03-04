"use client"

import Image from "next/image"
import {
  Rocket,
  X,
  AlertTriangle,
  RotateCcw,
  Truck,
  Package,
  type LucideIcon,
} from "lucide-react"
import { AutopilotBadge } from "@/components/ui/autopilot-badge"

export interface DualTimelineStep {
  date: string
  autopilot: string
  title: string
  description?: string
  detail?: string
}

export interface BrandTimeline {
  name: string
  logo?: string
  region?: string
  steps: DualTimelineStep[]
}

interface CaseDualTimelineProps {
  brandA: BrandTimeline
  brandB: BrandTimeline
  company?: string
  days?: number
}

function getIconForStep(title: string): LucideIcon {
  const t = title.toLowerCase()
  if (t.includes("go live") || t.includes("goes live") || t.includes("launch") || t.includes("migrat") || t.includes("migrated") || t.includes("connected")) return Rocket
  if (t.includes("cancel")) return X
  if (t.includes("damaged") || t.includes("transit")) return AlertTriangle
  if (t.includes("return") || t.includes("defect")) return RotateCcw
  if (t.includes("shipping") || t.includes("inquir")) return Truck
  if (t.includes("stock") || t.includes("pre-sales")) return Package
  return Rocket
}

function BrandTimelineColumn({ brand }: { brand: BrandTimeline }) {
  return (
    <div className="flex flex-col">
      {/* Brand header with logo */}
      <div className="flex items-center gap-3 mb-8">
        {brand.logo ? (
          <div className="w-12 h-12 rounded-sm bg-white border border-border flex items-center justify-center overflow-hidden shrink-0">
            <Image
              src={brand.logo}
              alt={`${brand.name} logo`}
              width={40}
              height={40}
              className="object-contain"
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center text-lg font-semibold text-primary shrink-0">
            {brand.name.charAt(0)}
          </div>
        )}
        <div>
          <h3 className="font-semibold text-foreground">{brand.name}</h3>
          {brand.region && <p className="text-xs text-muted-foreground">{brand.region}</p>}
        </div>
      </div>

      {/* Timeline steps */}
      <div className="relative">
        <div className="absolute left-[21.5px] top-4 bottom-4 w-0.5 bg-border" aria-hidden="true" />
        <div className="space-y-4">
          {brand.steps.map((step, i) => {
            const Icon = getIconForStep(step.title)
            return (
              <div key={i} className="relative flex items-start gap-5">
                <div className="flex-shrink-0 relative z-10">
                  <div
                    className="absolute bg-card"
                    style={{ width: "46px", height: "44px", left: "-2px", top: "0" }}
                  />
                  <div className="relative w-11 h-11 rounded-sm bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="px-4 pb-4 lg:px-5 lg:pb-5">
                    <AutopilotBadge className="mb-3">{step.autopilot} Autopilot</AutopilotBadge>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h4 className="text-base font-semibold text-foreground">{step.title}</h4>
                      <span className="text-sm text-muted-foreground">{step.date}</span>
                    </div>
                    {step.detail && (
                      <p className="text-sm text-muted-foreground/80 leading-relaxed">
                        {step.detail}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function CaseDualTimeline({ brandA, brandB, company, days }: CaseDualTimelineProps) {
  const lastA = brandA.steps[brandA.steps.length - 1]
  const lastB = brandB.steps[brandB.steps.length - 1]
  const finalAutopilot = lastA?.autopilot || lastB?.autopilot
  const daysText = days != null ? `${days} days` : "a matter of days"

  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            {company ? `${company}'s Autopilot Journey` : "The Autopilot Journey"}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
            {company
              ? `How each ${company} brand ramped up`
              : `Starting from 0% Autopilot to ${finalAutopilot} in just ${daysText}`}
          </h2>
        </div>

        {company && (
          <p className="mt-4 text-muted-foreground">
            {company} runs two kitchen brands. Each timeline shows when that brand went live and how Autopilot ramped.
          </p>
        )}
        <div className="mt-12 grid md:grid-cols-2 gap-12 lg:gap-16">
          <BrandTimelineColumn brand={brandA} />
          <BrandTimelineColumn brand={brandB} />
        </div>
      </div>
    </section>
  )
}
