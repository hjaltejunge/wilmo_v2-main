"use client"

import { motion } from "framer-motion"
import { Camera, Check } from "lucide-react"
import Image from "next/image"

export function LinkedInSelfiesSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background relative">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.02]">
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
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0A66C2] uppercase tracking-wider"
          >
            <Camera className="w-4 h-4" />
            Rule #2
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Always use <span className="text-[#0A66C2]">selfies</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-2xl text-muted-foreground max-w-2xl mx-auto font-serif"
          >
            Don&apos;t question it. Just do it.
          </motion.p>
        </div>

        {/* Selfie Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          <div className="relative aspect-square rounded-sm overflow-hidden border border-border">
            <Image
              src="/assets/linkedin/repost-78c6ae5e.png"
              alt="Selfie example 1"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="relative aspect-square rounded-sm overflow-hidden border border-border">
            <Image
              src="/assets/linkedin/villads-leth-d04d4547.png"
              alt="Selfie example 2"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="relative aspect-square rounded-sm overflow-hidden border border-border">
            <Image
              src="/assets/linkedin/villads-leth-78b08d9f.png"
              alt="Selfie example 3"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="relative aspect-square rounded-sm overflow-hidden border border-border">
            <Image
              src="/assets/linkedin/villads-leth-04943f17.png"
              alt="Selfie example 4"
              fill
              className="object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Key points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 max-w-2xl mx-auto"
        >
          <div className="grid gap-3">
            {[
              "Shows authenticity and builds personal brand",
              "Faces get 38% more engagement than posts without",
              "Every single viral post above has a selfie",
            ].map((point, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 bg-card border border-border rounded-sm"
              >
                <div className="w-6 h-6 rounded-full bg-[#0A66C2]/10 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#0A66C2]" />
                </div>
                <span className="text-foreground">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
