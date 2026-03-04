"use client"

import { ComponentType, useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Check, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

interface SlideCardProps {
  id: string
  title: string
  description: string
  component: ComponentType
  isSelected: boolean
  onSelect: (id: string) => void
  onPreview: (id: string) => void
  index: number
}

export function SlideCard({
  id,
  title,
  description,
  component: SlideComponent,
  isSelected,
  onSelect,
  onPreview,
  index,
}: SlideCardProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.15)

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth
        setScale(width / 1920)
      }
    }
    updateScale()
    const resizeObserver = new ResizeObserver(updateScale)
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }
    return () => resizeObserver.disconnect()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "group relative rounded-sm border transition-all cursor-pointer",
        isSelected
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-border bg-card hover:border-primary/50"
      )}
    >
      {/* Selection checkbox */}
      <button
        onClick={() => onSelect(id)}
        className={cn(
          "absolute top-3 left-3 z-20 w-6 h-6 rounded-sm border-2 flex items-center justify-center transition-all",
          isSelected
            ? "bg-primary border-primary"
            : "bg-background border-muted-foreground/30 group-hover:border-primary/50"
        )}
      >
        {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
      </button>

      {/* Preview button */}
      <button
        onClick={() => onPreview(id)}
        className="absolute top-3 right-3 z-20 w-8 h-8 rounded-sm bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-muted"
      >
        <Eye className="w-4 h-4 text-muted-foreground" />
      </button>

      {/* Thumbnail preview */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[16/9] overflow-hidden rounded-t-sm bg-background"
        onClick={() => onSelect(id)}
      >
        {/* Scaled down slide */}
        <div
          className="absolute origin-top-left pointer-events-none"
          style={{
            width: "1920px",
            height: "1080px",
            transform: `scale(${scale})`,
          }}
        >
          {/* Force slide to fit 1920x1080 by overriding min-h-screen */}
          <div
            className="w-[1920px] h-[1080px] overflow-hidden"
            style={{ minHeight: '1080px', maxHeight: '1080px' }}
          >
            <div className="[&>section]:min-h-[1080px] [&>section]:h-[1080px]">
              <SlideComponent />
            </div>
          </div>
        </div>

        {/* Overlay for better click handling */}
        <div className="absolute inset-0 bg-transparent" />
      </div>

      {/* Card info */}
      <div className="p-4" onClick={() => onSelect(id)}>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
          {description}
        </p>
      </div>

      {/* Selection order badge */}
      {isSelected && (
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center">
          {index + 1}
        </div>
      )}
    </motion.div>
  )
}
