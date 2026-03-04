"use client"

import { motion } from "framer-motion"
import { Newspaper, X, Check, MousePointerClick } from "lucide-react"
import Image from "next/image"

export function LinkedInNewsFirstSlide() {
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
            <Newspaper className="w-4 h-4" />
            Rule #7
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            News <span className="text-[#0A66C2]">first</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Write the headline in the first sentence. No buildup.
          </motion.p>
        </div>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Bad Example */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-red-500/30 rounded-sm p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center">
                <X className="w-5 h-5 text-red-500" />
              </div>
              <span className="text-lg font-medium text-red-500">Bad</span>
            </div>
            <div className="space-y-3 text-muted-foreground">
              <p>&quot;I have some very sad news&quot;</p>
              <p>&quot;It&apos;s been a long process&quot;</p>
              <p>&quot;But my co founder and I are splitting up&quot;</p>
            </div>
            <p className="mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
              People scroll past before the news
            </p>
          </motion.div>

          {/* Good Example */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-green-500/30 rounded-sm p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-green-500" />
              </div>
              <span className="text-lg font-medium text-green-500">Good</span>
            </div>
            <p className="text-xl text-foreground font-medium">
              &quot;My co founder and I are splitting up&quot;
            </p>
            <p className="mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
              Hook first, context after &quot;read more&quot;
            </p>
          </motion.div>
        </div>

        {/* Real Example */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 max-w-md mx-auto"
        >
          <div className="bg-card border border-border rounded-sm overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src="/assets/linkedin/villads-leth-17e92f04.png"
                alt="News first example post"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="p-4 text-center">
              <span className="text-sm text-[#0A66C2] font-medium">183,298 impressions</span>
            </div>
          </div>
        </motion.div>

        {/* Insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-10 p-6 bg-[#0A66C2]/5 border border-[#0A66C2]/20 rounded-sm max-w-3xl mx-auto"
        >
          <div className="flex items-start gap-3">
            <MousePointerClick className="w-5 h-5 text-[#0A66C2] shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">Algorithm insight:</span> LinkedIn rewards &quot;read more&quot; clicks more than likes.
              A person clicking &quot;read more&quot; spends longer on the platform than someone who just likes and scrolls.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
