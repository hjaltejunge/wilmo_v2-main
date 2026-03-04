import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"
import { ReactNode } from "react"

interface FeatureItem {
  /** Icon component */
  icon: LucideIcon
  /** Item title */
  title: string
  /** Item description */
  description: string
  /** Optional list of sub-items (bullet points) */
  items?: string[]
}

interface FeatureGridProps {
  /** Array of feature items */
  features: FeatureItem[]
  /** Number of columns */
  columns?: 2 | 3 | 4
  /** Grid style - bordered (gap-0 with interior borders) or cards (gap with individual cards) */
  variant?: "bordered" | "cards"
  /** Icon color variant */
  iconVariant?: "primary" | "destructive"
  /** Additional className for the grid container */
  className?: string
}

export function FeatureGrid({
  features,
  columns = 2,
  variant = "bordered",
  iconVariant = "primary",
  className,
}: FeatureGridProps) {
  const columnClasses = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  }

  const iconColorClasses = {
    primary: "bg-primary/10 text-primary group-hover:bg-primary/20",
    destructive: "bg-destructive/10 text-destructive group-hover:bg-destructive/20",
  }

  if (variant === "cards") {
    return (
      <div className={cn("grid gap-6", columnClasses[columns], className)}>
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group p-6 lg:p-8 rounded-sm border border-border bg-card"
          >
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "w-12 h-12 rounded-sm flex items-center justify-center shrink-0 transition-colors",
                  iconColorClasses[iconVariant]
                )}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
                {feature.items && feature.items.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {feature.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <div className="w-1 h-1 rounded-full bg-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Bordered variant
  return (
    <div
      className={cn(
        "grid border border-border rounded-sm overflow-hidden",
        columnClasses[columns],
        className
      )}
    >
      {features.map((feature, i) => {
        // Calculate border classes based on position
        const isLastRow = i >= features.length - columns
        const isLastInRow = (i + 1) % columns === 0

        return (
          <div
            key={feature.title}
            className={cn(
              "group p-6 lg:p-8 bg-card",
              !isLastRow && "border-b border-border",
              !isLastInRow && "md:border-r border-border"
            )}
          >
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "w-12 h-12 rounded-sm flex items-center justify-center shrink-0 transition-colors",
                  iconColorClasses[iconVariant]
                )}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
