import { cn } from "@/lib/utils"

interface TextHeroProps {
  /** The label text shown above the title */
  label: string
  /** First line of the title */
  title: string
  /** Second line of the title (rendered in primary color) */
  highlightedTitle: string
  /** Description text below the title */
  description: string
  /** Use compact bottom padding (for pages with content directly below) */
  compactBottom?: boolean
  /** Use larger description text */
  largeDescription?: boolean
}

export function TextHero({
  label,
  title,
  highlightedTitle,
  description,
  compactBottom = false,
  largeDescription = false,
}: TextHeroProps) {
  return (
    <section
      className={cn(
        "pt-32 lg:pt-40",
        compactBottom ? "pb-8 lg:pb-12" : "pb-16 lg:pb-20"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Label */}
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            {label}
          </span>

          {/* Title */}
          <h1
            className={cn(
              "mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground text-balance",
              largeDescription && "leading-[1.1]"
            )}
          >
            {title}
            <br />
            <span className="text-primary">{highlightedTitle}</span>
          </h1>

          {/* Description */}
          <p
            className={cn(
              "mt-6 text-muted-foreground leading-relaxed",
              largeDescription ? "text-lg lg:text-xl max-w-2xl mx-auto" : "text-lg"
            )}
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
