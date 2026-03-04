"use client"

import { useRef, useState } from "react"
import { toPng } from "html-to-image"
import { Download, Loader2, Check, FileCode, Image as ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { EmailTemplateType, generateEmailHtml, downloadHtmlFile } from "@/lib/email-html-generator"

interface DownloadableBannerProps {
  children: React.ReactNode
  filename: string
  className?: string
  dimensions?: string
  /** Background color for the downloaded image. Defaults to white to handle transparent gradients. Set to "transparent" for truly transparent PNGs. */
  backgroundColor?: string
  /** Email template type for HTML download. If provided, enables HTML download option. */
  emailTemplateType?: EmailTemplateType
}

export function DownloadableBanner({
  children,
  filename,
  className,
  dimensions,
  backgroundColor = "#ffffff",
  emailTemplateType,
}: DownloadableBannerProps) {
  const bannerRef = useRef<HTMLDivElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloaded, setDownloaded] = useState<"png" | "html" | false>(false)
  const [showOptions, setShowOptions] = useState(false)

  const handleDownloadPng = async () => {
    if (!bannerRef.current || isDownloading) return

    setIsDownloading(true)
    setDownloaded(false)
    setShowOptions(false)

    try {
      // Get the actual dimensions of the element
      const element = bannerRef.current
      const rect = element.getBoundingClientRect()

      // Generate PNG with high quality
      const dataUrl = await toPng(element, {
        quality: 1,
        pixelRatio: 2, // 2x for retina quality
        cacheBust: true,
        // Ensure proper dimensions
        width: rect.width,
        height: rect.height,
        // Add background color to handle transparent gradients
        backgroundColor: backgroundColor === "transparent" ? undefined : backgroundColor,
      })

      // Create download link
      const link = document.createElement("a")
      link.download = `${filename}.png`
      link.href = dataUrl
      link.click()

      setDownloaded("png")
      setTimeout(() => setDownloaded(false), 2000)
    } catch (error) {
      console.error("Failed to download banner:", error)
    } finally {
      setIsDownloading(false)
    }
  }

  const handleDownloadHtml = () => {
    if (!emailTemplateType || isDownloading) return

    setIsDownloading(true)
    setDownloaded(false)
    setShowOptions(false)

    try {
      const html = generateEmailHtml(emailTemplateType)
      downloadHtmlFile(html, filename)
      setDownloaded("html")
      setTimeout(() => setDownloaded(false), 2000)
    } catch (error) {
      console.error("Failed to download HTML:", error)
    } finally {
      setIsDownloading(false)
    }
  }

  const handleMainButtonClick = () => {
    if (emailTemplateType) {
      setShowOptions(!showOptions)
    } else {
      handleDownloadPng()
    }
  }

  return (
    <div className={cn("group relative", className)}>
      <div ref={bannerRef} className="overflow-hidden rounded-sm border border-border">
        {children}
      </div>

      {/* Download button overlay */}
      <div className="absolute top-2 right-2 z-20 flex flex-col items-end gap-1">
        <button
          onClick={handleMainButtonClick}
          disabled={isDownloading}
          className={cn(
            "flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm",
            "text-xs font-medium",
            "transition-all duration-200",
            "opacity-0 group-hover:opacity-100",
            downloaded
              ? "bg-primary text-primary-foreground"
              : "bg-background/90 text-foreground border border-border hover:bg-background shadow-sm",
            (isDownloading || showOptions) && "opacity-100"
          )}
        >
          {isDownloading ? (
            <>
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>Saving...</span>
            </>
          ) : downloaded ? (
            <>
              <Check className="w-3 h-3" />
              <span>Saved {downloaded.toUpperCase()}!</span>
            </>
          ) : (
            <>
              <Download className="w-3 h-3" />
              <span>Download</span>
            </>
          )}
        </button>

        {/* Download options dropdown */}
        {showOptions && emailTemplateType && (
          <div className="flex flex-col gap-1 animate-in fade-in slide-in-from-top-1 duration-150">
            <button
              onClick={handleDownloadPng}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm text-xs font-medium bg-background/90 text-foreground border border-border hover:bg-background shadow-sm transition-colors"
            >
              <ImageIcon className="w-3 h-3" />
              <span>PNG Image</span>
            </button>
            <button
              onClick={handleDownloadHtml}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm text-xs font-medium bg-background/90 text-foreground border border-border hover:bg-background shadow-sm transition-colors"
            >
              <FileCode className="w-3 h-3" />
              <span>HTML Email</span>
            </button>
          </div>
        )}
      </div>

      {/* Dimensions label */}
      {dimensions && (
        <div className="absolute bottom-2 left-2 z-20 px-2 py-1 rounded-sm bg-background/90 border border-border text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          {dimensions}
        </div>
      )}
    </div>
  )
}
