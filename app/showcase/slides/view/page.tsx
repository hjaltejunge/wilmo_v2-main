"use client"

import { useEffect, useState, useCallback, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Grid } from "lucide-react"
import { SlideNavigation } from "@/components/showcase/slide-navigation"
import { getSlidesByIds, type SlideConfig } from "@/lib/slides-registry"
import { Button } from "@/components/ui/button"

export default function SlideViewerPage() {
  const searchParams = useSearchParams()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)

  // Get slides from query params
  const slides = useMemo(() => {
    const slideIds = searchParams.get("slides")?.split(",").filter(Boolean) || []
    return getSlidesByIds(slideIds)
  }, [searchParams])

  const slideLabels = useMemo(() => slides.map((s) => s.title), [slides])

  const navigateToSlide = useCallback(
    (index: number) => {
      if (index >= 0 && index < slides.length) {
        setIsScrolling(true)
        setCurrentSlide(index)

        const slideElement = document.getElementById(`slide-${index}`)
        if (slideElement) {
          slideElement.scrollIntoView({ behavior: "instant" })
        }

        // Short timeout just to prevent scroll handler from overriding during navigation
        setTimeout(() => setIsScrolling(false), 50)
      }
    },
    [slides.length]
  )

  // Handle scroll to update current slide
  useEffect(() => {
    const handleScroll = () => {
      if (isScrolling) return

      const windowHeight = window.innerHeight
      const scrollPosition = window.scrollY + windowHeight / 2

      slides.forEach((_, index) => {
        const element = document.getElementById(`slide-${index}`)
        if (element) {
          const { top, bottom } = element.getBoundingClientRect()
          const elementTop = top + window.scrollY
          const elementBottom = bottom + window.scrollY

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setCurrentSlide(index)
          }
        }
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isScrolling, slides])

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault()
        navigateToSlide(currentSlide + 1)
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault()
        navigateToSlide(currentSlide - 1)
      } else if (e.key === "Home") {
        e.preventDefault()
        navigateToSlide(0)
      } else if (e.key === "End") {
        e.preventDefault()
        navigateToSlide(slides.length - 1)
      } else if (e.key === "Escape") {
        window.location.href = "/showcase/slides"
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentSlide, navigateToSlide, slides.length])

  // Empty state
  if (slides.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-serif font-medium text-foreground">
            No slides selected
          </h1>
          <p className="mt-2 text-muted-foreground">
            Select slides from the library to create a presentation.
          </p>
          <Link href="/showcase/slides" className="inline-block mt-6">
            <Button variant="primary" size="md" className="gap-2">
              <Grid className="w-4 h-4" />
              Go to Library
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Mobile header */}
      <div className="fixed top-0 left-0 right-0 z-50 lg:hidden bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <Link
            href="/showcase/slides"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Library
          </Link>
          <span className="text-xs text-muted-foreground tabular-nums">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>
      </div>

      {/* Desktop back button */}
      <Link
        href="/showcase/slides"
        className="fixed top-6 left-6 z-50 hidden lg:flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground bg-background/80 backdrop-blur-sm border border-border rounded-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Library
      </Link>

      {/* Slide Navigation */}
      <SlideNavigation
        totalSlides={slides.length}
        currentSlide={currentSlide}
        onNavigate={navigateToSlide}
        labels={slideLabels}
      />

      {/* Slides */}
      <main>
        {slides.map((slide, index) => (
          <div key={slide.id} id={`slide-${index}`}>
            <slide.component />
          </div>
        ))}
      </main>

      {/* Keyboard hints */}
      <div className="fixed bottom-6 left-6 z-50 hidden lg:flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <kbd className="px-1.5 py-0.5 bg-muted border border-border rounded text-[10px]">↑</kbd>
          <kbd className="px-1.5 py-0.5 bg-muted border border-border rounded text-[10px]">↓</kbd>
          Navigate
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className="px-1.5 py-0.5 bg-muted border border-border rounded text-[10px]">Esc</kbd>
          Exit
        </span>
      </div>
    </div>
  )
}
