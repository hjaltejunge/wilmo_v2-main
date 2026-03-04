"use client"

import { motion } from "framer-motion"
import { Users, ArrowUp } from "lucide-react"
import Image from "next/image"

export function LinkedInTaggingSlide() {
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
            <Users className="w-4 h-4" />
            Rule #6
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Tag <span className="text-[#0A66C2]">high followers</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            When they engage, your post instantly reaches their entire network.
          </motion.p>
        </div>

        {/* Example */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
          {/* Post Example */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-sm overflow-hidden"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src="/assets/linkedin/halte-ruby-junge-1bb5d200.png"
                alt="Tagged post example - Hjalte Ruby Junge"
                fill
                className="object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Explanation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="p-6 bg-card border border-border rounded-sm">
              <h3 className="text-xl font-serif font-medium text-foreground mb-4">How it works:</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0A66C2]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-sm font-medium text-[#0A66C2]">1</span>
                  </div>
                  <p className="text-muted-foreground">
                    Tag someone with a large following in your post
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0A66C2]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-sm font-medium text-[#0A66C2]">2</span>
                  </div>
                  <p className="text-muted-foreground">
                    When they like or comment, your post appears to their followers
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0A66C2]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-sm font-medium text-[#0A66C2]">3</span>
                  </div>
                  <p className="text-muted-foreground">
                    <span className="text-foreground font-medium">Even better:</span> Get the person in the image with you
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#0A66C2]/5 border border-[#0A66C2]/20 rounded-sm">
              <div className="flex items-center gap-3 mb-3">
                <ArrowUp className="w-5 h-5 text-[#0A66C2]" />
                <span className="font-semibold text-foreground">Instant boost</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Tagging <span className="text-[#0A66C2]">@Villads Leth</span> and having me comment 
                instantly boosts the post to my <span className="text-foreground font-medium">15k followers</span>.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
