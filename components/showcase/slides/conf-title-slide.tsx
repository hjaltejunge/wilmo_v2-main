"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { TEAM } from "@/lib/asset-paths"

export function ConfTitleSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center relative bg-background">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-sm bg-primary/10 text-primary text-sm font-medium px-4 py-2 mb-8"
          >
            AI Konference 2026
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-foreground"
          >
            AI i <span className="text-primary">Kundeservice</span>
          </motion.h1>

          {/* Speaker Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 flex flex-col items-center gap-6"
          >
            <div className="w-40 h-40 lg:w-48 lg:h-48 rounded-sm overflow-hidden border border-border">
              <Image
                src={TEAM.villadsLeth}
                alt="Villads Leth"
                width={192}
                height={192}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center">
              <div className="text-2xl font-medium text-foreground">Villads Leth</div>
              <div className="text-lg text-muted-foreground">Founder & CEO, Wilmo.ai</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
