"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"
import { BRAND } from "@/lib/asset-paths"

interface WilmoLogoProps {
  /** Size class for width and height (e.g., "w-6 h-6", "w-8 h-8") */
  className?: string
}

/**
 * Wilmo logo component for use in banners and marketing materials.
 * Uses the official logo from /public/wilmo-logo.png
 */
export function WilmoLogo({ className = "w-6 h-6" }: WilmoLogoProps) {
  return (
    <Image
      src={BRAND.logo}
      alt="Wilmo"
      width={96}
      height={96}
      className={cn("object-contain", className)}
    />
  )
}
