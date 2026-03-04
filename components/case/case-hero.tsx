import { Coins, Clock, TrendingUp } from "lucide-react"
import { LightningIcon } from "@/components/ui/lightning-icon"

interface Stat {
  label: string
  value: string
}

interface CaseHeroData {
  company: string
  industry: string
  date: string
  headline: string
  description: string
  stats: Stat[]
}

interface CaseHeroProps {
  data: CaseHeroData
}

const iconMap: Record<string, typeof Coins> = {
  "DKK Saved / Year": Coins,
  "Saved / Year": Coins,
  "AI Resolution Time": Clock,
  "Faster Resolution": TrendingUp,
}

export function CaseHero({ data }: CaseHeroProps) {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Case Study</span>
          <p className="mt-4 text-2xl sm:text-3xl font-serif font-medium tracking-tight text-foreground text-balance">
            {data.company}
          </p>
          <p className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">{data.industry}</p>
          <h1 className="mt-8 text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground text-balance">
            {data.headline}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{data.description}</p>
        </div>

        {/* Stats Grid - 2x2 */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden">
            {data.stats.map((stat, i) => {
              const Icon = iconMap[stat.label]
              const isAutopilot = stat.label === "Tickets on Autopilot"
              return (
                <div
                  key={stat.label}
                  className={`p-6 lg:p-8 ${
                    i % 2 === 0 ? "md:border-r border-border" : ""
                  } ${i < 2 ? "border-b border-border" : ""}`}
                >
                  <div className="flex items-start gap-4">
                    {isAutopilot ? (
                      <LightningIcon size="lg" />
                    ) : Icon ? (
                      <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    ) : null}
                    <div>
                      <p className="text-base font-semibold text-foreground">{stat.value}</p>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{stat.label}</p>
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
