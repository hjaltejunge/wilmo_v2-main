"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import Image from "next/image"
import { BRAND } from "@/lib/asset-paths"

export function TitleSlide() {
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
            Investor Presentation
          </motion.div>

          {/* Logo/Company Name */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="w-24 h-24 lg:w-32 lg:h-32 mb-6">
              <Image
                src={BRAND.logo}
                alt="Wilmo"
                width={128}
                height={128}
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-serif font-medium tracking-tight text-foreground">
              Wilmo
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-xl sm:text-2xl lg:text-3xl text-primary font-serif"
          >
            AI Customer Support for E-commerce
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            The AI-powered support platform that automates 78% of tickets
            for e-commerce brands. Built for AI agents, not humans.
          </motion.p>

          {/* Key Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-16 flex flex-wrap justify-center gap-12 lg:gap-16"
          >
            {[
              { value: "78%", label: "Automation Rate" },
              { value: "€160K+", label: "Saved per Client/Year" },
              { value: "26", label: "Days to Full Deployment" },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl lg:text-5xl font-serif font-medium text-foreground">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs uppercase tracking-wider">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
