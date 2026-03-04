"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Play, X, Layers, Link2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SlideCard } from "@/components/showcase/slide-card"
import { SlidePreviewModal } from "@/components/showcase/slide-preview-modal"
import {
  slidesRegistry,
  generateViewerUrl,
  categoryLabels,
  type SlideCategory,
} from "@/lib/slides-registry"

export default function ShowcaseSlidesPage() {
  const router = useRouter()
  const [selectedSlides, setSelectedSlides] = useState<string[]>([])
  const [previewSlideId, setPreviewSlideId] = useState<string | null>(null)
  const [copiedLink, setCopiedLink] = useState(false)

  // Get preview slide data
  const previewSlide = useMemo(() => {
    if (!previewSlideId) return null
    return slidesRegistry.find((s) => s.id === previewSlideId) || null
  }, [previewSlideId])

  // Get current preview index for navigation
  const previewIndex = useMemo(() => {
    if (!previewSlideId) return -1
    return slidesRegistry.findIndex((s) => s.id === previewSlideId)
  }, [previewSlideId])

  // Group slides by category
  const slidesByCategory = useMemo(() => {
    const grouped: Record<SlideCategory, typeof slidesRegistry> = {
      intro: [],
      problem: [],
      solution: [],
      traction: [],
      business: [],
      team: [],
      closing: [],
      bridge: [],
      internal: [],
      linkedin: [],
      conference: [],
    }
    slidesRegistry.forEach((slide) => {
      grouped[slide.category].push(slide)
    })
    return grouped
  }, [])

  const handleSelect = (id: string) => {
    setSelectedSlides((prev) => {
      if (prev.includes(id)) {
        return prev.filter((s) => s !== id)
      }
      return [...prev, id]
    })
  }

  const handleSelectAll = () => {
    if (selectedSlides.length === slidesRegistry.length) {
      setSelectedSlides([])
    } else {
      setSelectedSlides(slidesRegistry.map((s) => s.id))
    }
  }

  const handlePlay = () => {
    if (selectedSlides.length === 0) return
    const url = generateViewerUrl(selectedSlides)
    router.push(url)
  }

  const handleCopyLink = async () => {
    if (selectedSlides.length === 0) return
    const url = generateViewerUrl(selectedSlides)
    const fullUrl = `${window.location.origin}${url}`
    await navigator.clipboard.writeText(fullUrl)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  const handlePreview = (id: string) => {
    setPreviewSlideId(id)
  }

  const handlePreviewNav = (direction: "prev" | "next") => {
    if (previewIndex === -1) return
    const newIndex = direction === "prev" ? previewIndex - 1 : previewIndex + 1
    if (newIndex >= 0 && newIndex < slidesRegistry.length) {
      setPreviewSlideId(slidesRegistry[newIndex].id)
    }
  }

  // Get selection order for a slide
  const getSelectionOrder = (id: string) => {
    const index = selectedSlides.indexOf(id)
    return index === -1 ? -1 : index
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="pt-4 pb-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/showcase">Showcase</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Slides</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-lg font-semibold text-foreground">Slide Library</h1>
              <p className="text-sm text-muted-foreground">
                {selectedSlides.length} of {slidesRegistry.length} selected
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSelectAll}
                className="text-muted-foreground"
              >
                {selectedSlides.length === slidesRegistry.length ? "Deselect All" : "Select All"}
              </Button>
              {selectedSlides.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedSlides([])}
                  className="text-muted-foreground"
                >
                  <X className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Selection Action Bar */}
      <motion.div
        initial={false}
        animate={{
          height: selectedSlides.length > 0 ? "auto" : 0,
          opacity: selectedSlides.length > 0 ? 1 : 0,
        }}
        className="overflow-hidden bg-primary/5 border-b border-primary/20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-primary/20 flex items-center justify-center">
                <Layers className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  {selectedSlides.length} slide{selectedSlides.length !== 1 ? "s" : ""} selected
                </p>
                <p className="text-sm text-muted-foreground">
                  Ready to create presentation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                variant="secondary"
                size="md"
                onClick={handleCopyLink}
                className="flex-1 sm:flex-none gap-2"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Link2 className="w-4 h-4" />
                    Copy Link
                  </>
                )}
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={handlePlay}
                className="flex-1 sm:flex-none gap-2"
              >
                <Play className="w-4 h-4" />
                Play Presentation
              </Button>
            </div>
          </div>

          {/* Selected slides preview */}
          {selectedSlides.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedSlides.map((id, index) => {
                const slide = slidesRegistry.find((s) => s.id === id)
                if (!slide) return null
                return (
                  <button
                    key={id}
                    onClick={() => handleSelect(id)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-sm text-sm hover:border-destructive/50 hover:bg-destructive/5 transition-colors group"
                  >
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs font-medium flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-foreground">{slide.title}</span>
                    <X className="w-3 h-3 text-muted-foreground group-hover:text-destructive" />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </motion.div>

      {/* Slides Grid */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {Object.entries(slidesByCategory).map(([category, slides]) => {
          if (slides.length === 0) return null
          return (
            <section key={category} className="mb-12">
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                {categoryLabels[category as SlideCategory]}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {slides.map((slide, index) => {
                  const selectionOrder = getSelectionOrder(slide.id)
                  return (
                    <SlideCard
                      key={slide.id}
                      id={slide.id}
                      title={slide.title}
                      description={slide.description}
                      component={slide.component}
                      isSelected={selectedSlides.includes(slide.id)}
                      onSelect={handleSelect}
                      onPreview={handlePreview}
                      index={selectionOrder}
                    />
                  )
                })}
              </div>
            </section>
          )
        })}
      </main>

      {/* Preview Modal */}
      <SlidePreviewModal
        isOpen={!!previewSlideId}
        onClose={() => setPreviewSlideId(null)}
        slide={previewSlide}
        onPrevious={() => handlePreviewNav("prev")}
        onNext={() => handlePreviewNav("next")}
        hasPrevious={previewIndex > 0}
        hasNext={previewIndex < slidesRegistry.length - 1}
      />
    </div>
  )
}
