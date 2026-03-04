"use client"

import { motion } from "framer-motion"
import { LoomEmbed } from "@/components/ui/loom-embed"

export function DemoVideo() {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Product Demo
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground text-balance">
            See Wilmo
            <br />
            <span className="text-primary">in action</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Watch how AI agents handle real customer conversations with empathy and efficiency. From order cancellations
            to complex product inquiries.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-2xl shadow-primary/5"
        >
          <LoomEmbed
            videoUrl="https://www.loom.com/share/5fe016af17b7434e9cb9f62393a60891"
            title="Wilmo Product Demo"
          />
        </motion.div>
      </div>
    </section>
  )
}
