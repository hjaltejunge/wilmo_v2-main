import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary variant with brutalist styling
        primary: "bg-primary text-primary-foreground hover:bg-primary/90 btn-brutalist rounded-sm",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 btn-brutalist-outline rounded-sm",
        outline: "border border-border bg-transparent hover:bg-secondary/50 btn-brutalist-outline rounded-sm",
        ghost: "hover:bg-secondary/80 text-foreground rounded-sm",
        // Destructive variant for danger actions
        destructive: "bg-destructive text-white hover:bg-destructive/90 btn-brutalist rounded-sm",
        // Link variant - text-based styling
        link: "text-primary underline-offset-4 hover:underline rounded-sm",
        // Special variants for CTA sections
        "cta-primary": "bg-white text-primary hover:bg-white/90 btn-brutalist rounded-sm",
        "cta-outline": "border border-white/30 text-primary-foreground hover:bg-white/10 bg-transparent rounded-sm",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-6 text-sm",
        lg: "h-12 px-8 text-base",
        default: "h-9 px-4 py-2",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
