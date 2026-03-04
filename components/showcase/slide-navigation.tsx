"use client"

import { ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface SlideNavigationProps {
  totalSlides: number
  currentSlide: number
  onNavigate: (slide: number) => void
  labels?: string[]
}

export function SlideNavigation({
  totalSlides,
  currentSlide,
  onNavigate,
  labels = [],
}: SlideNavigationProps) {
  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-3">
      <button
        onClick={() => onNavigate(Math.max(0, currentSlide - 1))}
        disabled={currentSlide === 0}
        className="w-10 h-10 rounded-sm border border-border bg-background/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Previous slide"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      <div className="flex flex-col gap-2 py-3">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <button
            key={i}
            onClick={() => onNavigate(i)}
            className="group relative flex items-center"
            aria-label={`Go to slide ${i + 1}${labels[i] ? `: ${labels[i]}` : ""}`}
          >
            {labels[i] && (
              <span
                className={cn(
                  "absolute right-full mr-3 text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity",
                  currentSlide === i ? "text-primary" : "text-muted-foreground"
                )}
              >
                {labels[i]}
              </span>
            )}
            <div
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                currentSlide === i
                  ? "bg-primary scale-125"
                  : "bg-border hover:bg-muted-foreground"
              )}
            />
          </button>
        ))}
      </div>

      <button
        onClick={() => onNavigate(Math.min(totalSlides - 1, currentSlide + 1))}
        disabled={currentSlide === totalSlides - 1}
        className="w-10 h-10 rounded-sm border border-border bg-background/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Next slide"
      >
        <ChevronDown className="w-5 h-5" />
      </button>

      <div className="mt-2 text-xs font-medium text-muted-foreground tabular-nums">
        {currentSlide + 1}/{totalSlides}
      </div>
    </nav>
  )
}
