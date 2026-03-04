import { Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { LightningIcon } from "./lightning-icon"

interface AutopilotBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  variant?: "default" | "filled"
}

function AutopilotBadge({ children, className, variant = "default", ...props }: AutopilotBadgeProps) {
  if (variant === "filled") {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-1.5 px-2 py-1 rounded-sm bg-primary/10",
          className
        )}
        {...props}
      >
        <Zap className="w-3 h-3 text-primary" />
        <span className="text-xs font-medium text-primary uppercase tracking-wider">
          {children ?? "Autopilot"}
        </span>
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
      <LightningIcon size="sm" />
      <span className="text-xs font-medium text-primary uppercase tracking-wider">
        {children ?? "Autopilot"}
      </span>
    </div>
  )
}

export { AutopilotBadge }
