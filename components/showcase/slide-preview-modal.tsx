"use client"

import { ComponentType, useState, useEffect, useRef } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface SlidePreviewModalProps {
  isOpen: boolean
  onClose: () => void
  slide: {
    id: string
    title: string
    description: string
    component: ComponentType
  } | null
  onPrevious?: () => void
  onNext?: () => void
  hasPrevious?: boolean
  hasNext?: boolean
}

export function SlidePreviewModal({
  isOpen,
  onClose,
  slide,
  onPrevious,
  onNext,
  hasPrevious = false,
  hasNext = false,
}: SlidePreviewModalProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)

  useEffect(() => {
    if (!isOpen) return

    const updateScale = () => {
      if (containerRef.current) {
        // Container has 16:9 aspect ratio, so scale based on width
        const containerWidth = containerRef.current.offsetWidth
        const newScale = containerWidth / 1920
        if (newScale > 0) {
          setScale(newScale)
        }
      }
    }

    // Use ResizeObserver for reliable size detection
    const resizeObserver = new ResizeObserver(updateScale)

    // Small delay to ensure DOM is ready, then observe
    const timer = setTimeout(() => {
      if (containerRef.current) {
        resizeObserver.observe(containerRef.current)
        updateScale()
      }
    }, 10)

    return () => {
      clearTimeout(timer)
      resizeObserver.disconnect()
    }
  }, [isOpen])

  if (!slide) return null

  const SlideComponent = slide.component

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="flex flex-col max-w-[90vw] sm:max-w-[90vw] w-full p-0 gap-0 overflow-hidden"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">{slide.title} - Preview</DialogTitle>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/50 shrink-0">
          <div>
            <h3 className="font-semibold text-foreground text-sm">{slide.title}</h3>
            <p className="text-xs text-muted-foreground">{slide.description}</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Navigation buttons */}
            <div className="flex items-center gap-1 mr-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onPrevious}
                disabled={!hasPrevious}
                className="h-7 w-7 p-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onNext}
                disabled={!hasNext}
                className="h-7 w-7 p-0"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-7 w-7 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Slide content - 16:9 aspect ratio container */}
        <div
          ref={containerRef}
          className="relative w-full aspect-[16/9] bg-muted/20"
        >
          <div
            className="absolute origin-top-left"
            style={{
              width: "1920px",
              height: "1080px",
              transform: `scale(${scale})`,
            }}
          >
            {/* Force slide to fit 1920x1080 by overriding min-h-screen */}
            <div
              className="w-[1920px] h-[1080px] overflow-hidden bg-background"
              style={{ minHeight: '1080px', maxHeight: '1080px' }}
            >
              <div className="[&>section]:min-h-[1080px] [&>section]:h-[1080px]">
                <SlideComponent />
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
