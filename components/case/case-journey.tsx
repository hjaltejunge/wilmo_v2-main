import {
  Rocket,
  X,
  AlertTriangle,
  RotateCcw,
  Truck,
  Package,
  type LucideIcon
} from "lucide-react"
import { AutopilotBadge } from "@/components/ui/autopilot-badge"

interface JourneyStep {
  date: string
  autopilot: string
  title: string
  description: string
  detail?: string
}

interface CaseJourneyProps {
  data: JourneyStep[]
  days?: number
}

// Helper to get icon for timeline
function getIconForJourney(title: string, index: number): LucideIcon {
  const titleLower = title.toLowerCase()
  if (titleLower.includes("go live") || titleLower.includes("goes live") || titleLower.includes("launch") || titleLower.includes("migrat") || titleLower.includes("connected")) return Rocket
  if (titleLower.includes("cancel")) return X
  if (titleLower.includes("damaged") || titleLower.includes("transit")) return AlertTriangle
  if (titleLower.includes("return") || titleLower.includes("defect")) return RotateCcw
  if (titleLower.includes("shipping") || titleLower.includes("inquir")) return Truck
  if (titleLower.includes("stock") || titleLower.includes("pre-sales")) return Package
  return Rocket
}

export function CaseJourney({ data, days }: CaseJourneyProps) {
  const lastStep = data[data.length - 1]
  const daysText = days != null ? `${days} days` : "a matter of days"

  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">The Autopilot Journey</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
            Starting from 0% Autopilot to {lastStep?.autopilot} in just {daysText}
          </h2>
        </div>

        <div className="mt-12 relative">
          {/* Vertical line passing through center of icons */}
          <div className="absolute left-[21.5px] top-4 bottom-4 lg:bottom-5 w-0.5 bg-border" aria-hidden="true" />

          <div className="space-y-4">
            {data.map((step, i) => {
              const Icon = getIconForJourney(step.title, i)

              return (
                <div key={i} className="relative flex items-start gap-5">
                  {/* Icon box on left - primary/10 background with solid card behind to hide line */}
                  <div className="flex-shrink-0 relative z-10">
                    {/* Solid background to hide line - extends to cover the line */}
                    <div className="absolute bg-card" style={{ width: '46px', height: '44px', left: '-2px', top: '0' }} />
                    {/* Icon box with primary/10 color - no border, all icons same color */}
                    <div className="relative w-11 h-11 rounded-sm bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  {/* Content card on right */}
                  <div className="flex-1">
                    <div className="px-4 pb-4 lg:px-5 lg:pb-5 relative">
                      {/* Autopilot percentage with lightning icon */}
                      <AutopilotBadge className="mb-3">
                        {step.autopilot} Autopilot
                      </AutopilotBadge>

                      {/* Title with date on same line */}
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                        <span className="text-sm text-muted-foreground">{step.date}</span>
                      </div>

                      {/* Descriptions */}
                      {step.detail && (
                        <p className="text-sm text-muted-foreground/80 leading-relaxed">{step.detail}</p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
