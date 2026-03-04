"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Play } from "lucide-react"
import { cn } from "@/lib/utils"

interface VideoThumbnailProps {
  onClick: () => void
  className?: string
  thumbnailUrl?: string
  title?: string
}

export function VideoThumbnail({
  onClick,
  className,
  thumbnailUrl = "https://cdn.loom.com/sessions/thumbnails/5fe016af17b7434e9cb9f62393a60891-with-play.gif",
  title = "Click to watch demo",
}: VideoThumbnailProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative w-full aspect-video rounded-sm overflow-hidden border border-border bg-card cursor-pointer group",
        className
      )}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      aria-label={title}
    >
      {/* Thumbnail Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{
          backgroundImage: `url(${thumbnailUrl})`,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Play Button */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative">
          {/* Ripple Effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/30"
            animate={{
              scale: [1, 1.4, 1.4],
              opacity: [0.6, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
            style={{ width: 80, height: 80, marginLeft: -4, marginTop: -4 }}
          />
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
          </div>
        </div>
      </motion.div>

      {/* Bottom Text */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <motion.p
          className="text-white text-sm font-medium"
          animate={{ opacity: isHovered ? 1 : 0.8 }}
        >
          Click to watch the demo
        </motion.p>
      </div>

      {/* Duration Badge */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-sm">
        <span className="text-white text-xs font-medium">4:32</span>
      </div>
    </motion.button>
  )
}
