import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface SectionHeaderProps {
  /** Small uppercase label above the title */
  label: string
  /** Main heading - can be string or ReactNode for custom formatting (line breaks, etc.) */
  title: ReactNode
  /** Optional description paragraph below the title */
  description?: string
  /** Text alignment */
  align?: "left" | "center"
  /** Maximum width of the container */
  maxWidth?: "sm" | "md" | "lg"
  /** Additional className for the container */
  className?: string
}

const maxWidthClasses = {
  sm: "max-w-xl",
  md: "max-w-2xl",
  lg: "max-w-3xl",
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  maxWidth = "md",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        maxWidthClasses[maxWidth],
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <span className="text-sm font-medium text-primary uppercase tracking-wider">
        {label}
      </span>
      <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
