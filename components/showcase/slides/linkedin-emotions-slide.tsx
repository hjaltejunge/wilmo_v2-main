"use client"

import { motion } from "framer-motion"
import { Heart, TrendingUp } from "lucide-react"
import Image from "next/image"

export function LinkedInEmotionsSlide() {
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
            <Heart className="w-4 h-4" />
            Rule #1
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Show <span className="text-[#0A66C2]">emotions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Start your posts with raw emotion. &quot;WUHUUUUU&quot; and &quot;BOOOOOM&quot; outperform
            professional intros every time.
          </motion.p>
        </div>

        {/* Examples Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Example 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-sm overflow-hidden"
          >
            <div className="p-4 border-b border-border bg-muted/30">
              <span className="text-2xl font-serif text-foreground">&quot;Wuhuuuuu&quot;</span>
            </div>
            <div className="relative aspect-[4/5]">
              <Image
                src="/assets/linkedin/villads-leth-edf185ba.png"
                alt="Wuhuuuuu post - raised $190k"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="p-4 bg-muted/30 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span>74,046 impressions</span>
              </div>
              <span className="text-sm font-medium text-[#0A66C2]">$190k raised</span>
            </div>
          </motion.div>

          {/* Example 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-sm overflow-hidden"
          >
            <div className="p-4 border-b border-border bg-muted/30">
              <span className="text-2xl font-serif text-foreground">&quot;Booooom&quot;</span>
            </div>
            <div className="relative aspect-[4/5]">
              <Image
                src="/assets/linkedin/villads-leth-330e80d2.png"
                alt="Booooom post - €57k ARR"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="p-4 bg-muted/30 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span>127,979 impressions</span>
              </div>
              <span className="text-sm font-medium text-[#0A66C2]">€57k ARR</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
