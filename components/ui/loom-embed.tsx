"use client"

import { cn } from "@/lib/utils"

interface LoomEmbedProps {
  videoUrl: string
  title?: string
  className?: string
}

// Convert any Loom URL to embed URL
function getEmbedUrl(url: string): string {
  return url.replace("/share/", "/embed/")
}

export function LoomEmbed({
  videoUrl,
  title = "Video",
  className
}: LoomEmbedProps) {
  const embedUrl = getEmbedUrl(videoUrl)

  return (
    <div className={cn("relative aspect-video", className)}>
      <iframe
        src={embedUrl}
        frameBorder="0"
        allowFullScreen
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        className="absolute inset-0 w-full h-full"
        title={title}
      />
    </div>
  )
}
