"use client"

import { motion } from "framer-motion"
import { Linkedin } from "lucide-react"

export function LinkedInTitleSlide() {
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
            className="inline-flex items-center gap-2 rounded-sm bg-[#0A66C2]/10 text-[#0A66C2] text-sm font-medium px-4 py-2 mb-8"
          >
            <Linkedin className="w-4 h-4" />
            Internal Playbook
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-foreground">
              The <span className="text-[#0A66C2]">LinkedIn</span>
            </h1>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-foreground">
              Playbook
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 text-xl sm:text-2xl text-muted-foreground"
          >
            7 rules that got me 15k followers
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex justify-center gap-12"
          >
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-serif font-medium text-foreground">15k+</div>
              <div className="text-sm text-muted-foreground mt-1">Followers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-serif font-medium text-foreground">1M+</div>
              <div className="text-sm text-muted-foreground mt-1">Impressions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-serif font-medium text-foreground">7</div>
              <div className="text-sm text-muted-foreground mt-1">Rules</div>
            </div>
          </motion.div>

          {/* Author */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-16 text-sm text-muted-foreground uppercase tracking-wider"
          >
            By Villads Leth
          </motion.p>
        </div>
      </div>
    </section>
  )
}
