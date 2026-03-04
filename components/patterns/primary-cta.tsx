import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface CTAButton {
  label: string
  href: string
  variant?: "primary" | "outline"
  showArrow?: boolean
  external?: boolean
}

interface PrimaryCTAProps {
  /** Main heading text */
  title: string
  /** Description text below the heading */
  description: string
  /** Array of CTA buttons */
  buttons: CTAButton[]
  /** Optional icon displayed above the title */
  icon?: LucideIcon
  /** Background style variant */
  background?: "grid" | "blur" | "none"
  /** Show top border on section */
  borderTop?: boolean
  /** Additional className for the section */
  className?: string
}

function GridBackground() {
  return (
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-0 right-0 h-px bg-white" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white" />
      <div className="absolute top-0 bottom-0 left-1/4 w-px bg-white" />
      <div className="absolute top-0 bottom-0 right-1/4 w-px bg-white" />
    </div>
  )
}

function BlurBackground() {
  return (
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
    </div>
  )
}

export function PrimaryCTA({
  title,
  description,
  buttons,
  icon: Icon,
  background = "grid",
  borderTop = false,
  className,
}: PrimaryCTAProps) {
  const hasBackground = background !== "none"

  return (
    <section
      className={cn(
        "py-24 lg:py-32",
        borderTop && "border-t border-border",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            hasBackground && "relative rounded-sm bg-primary overflow-hidden",
            background === "grid" && "border border-primary"
          )}
        >
          {/* Background effect */}
          {background === "grid" && <GridBackground />}
          {background === "blur" && <BlurBackground />}

          <div
            className={cn(
              "text-center",
              hasBackground && "relative px-8 py-14 lg:px-16 lg:py-20"
            )}
          >
            <div className="max-w-2xl mx-auto">
              {/* Optional Icon */}
              {Icon && (
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-white/10 mb-6">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
              )}

              {/* Title */}
              <h2
                className={cn(
                  "font-serif font-medium tracking-tight text-balance",
                  hasBackground
                    ? "text-2xl sm:text-3xl lg:text-4xl text-primary-foreground"
                    : "text-3xl sm:text-4xl text-foreground"
                )}
              >
                {title}
              </h2>

              {/* Description */}
              <p
                className={cn(
                  "mt-4",
                  hasBackground
                    ? "text-base text-primary-foreground/80"
                    : "text-lg text-muted-foreground"
                )}
              >
                {description}
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                {buttons.map((button, i) => (
                  <Link
                    key={i}
                    href={button.href}
                    {...(button.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <Button
                      size="lg"
                      variant={
                        hasBackground
                          ? button.variant === "outline"
                            ? "cta-outline"
                            : "cta-primary"
                          : button.variant === "outline"
                            ? "outline"
                            : "primary"
                      }
                      className={button.showArrow ? "gap-2" : undefined}
                    >
                      {button.label}
                      {button.showArrow && <ArrowRight className="w-4 h-4" />}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
