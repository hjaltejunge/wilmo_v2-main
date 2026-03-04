"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { BRAND } from "@/lib/asset-paths"

export function Q1TitleSlide() {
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
            <Image
              src={BRAND.logo}
              alt="Wilmo"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            Team Presentation
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-serif font-medium tracking-tight text-foreground">
              Q1 <span className="text-primary">2026</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-xl sm:text-2xl lg:text-3xl text-muted-foreground font-serif"
          >
            Where we are, where we&apos;re going
          </motion.p>

          {/* Date */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 text-sm text-muted-foreground uppercase tracking-wider"
          >
            January 30th, 2026
          </motion.p>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-16 flex justify-center"
          >
            <div className="w-16 h-16">
              <Image
                src={BRAND.logo}
                alt="Wilmo"
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
