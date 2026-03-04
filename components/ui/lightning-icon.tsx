import { Zap } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const lightningIconVariants = cva(
  "rounded-sm bg-primary/10 flex items-center justify-center shrink-0",
  {
    variants: {
      size: {
        sm: "w-5 h-5",
        md: "w-10 h-10",
        lg: "w-12 h-12",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  }
)

const iconSizeMap = {
  sm: "w-3 h-3",
  md: "w-5 h-5",
  lg: "w-6 h-6",
}

interface LightningIconProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof lightningIconVariants> {}

function LightningIcon({ className, size = "sm", ...props }: LightningIconProps) {
  return (
    <div className={cn(lightningIconVariants({ size }), className)} {...props}>
      <Zap className={cn(iconSizeMap[size || "sm"], "text-primary")} />
    </div>
  )
}

// Circular lightning indicator with optional pulse animation
// Used for thinking/processing states
const circularIndicatorSizeMap = {
  sm: { container: "w-5 h-5", icon: "w-3 h-3", pulse: "-inset-0.5" },
  md: { container: "w-6 h-6", icon: "w-3.5 h-3.5", pulse: "-inset-1" },
  lg: { container: "w-8 h-8", icon: "w-4 h-4", pulse: "-inset-1" },
}

interface LightningIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg"
  pulse?: boolean
}

function LightningIndicator({
  className,
  size = "md",
  pulse = false,
  ...props
}: LightningIndicatorProps) {
  const sizes = circularIndicatorSizeMap[size]

  return (
    <div className={cn("relative", className)} {...props}>
      <div className={cn(
        "flex items-center justify-center rounded-full bg-primary",
        sizes.container
      )}>
        <Zap className={cn(sizes.icon, "text-white")} />
      </div>
      {pulse && (
        <span className={cn(
          "absolute animate-ping rounded-full bg-primary opacity-30",
          sizes.pulse,
          sizes.container
        )} />
      )}
    </div>
  )
}

export { LightningIcon, LightningIndicator, lightningIconVariants }
