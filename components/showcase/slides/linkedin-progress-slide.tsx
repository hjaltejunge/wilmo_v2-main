"use client"

import { motion } from "framer-motion"
import { TrendingUp, ArrowRight } from "lucide-react"
import Image from "next/image"

const storyPairs = [
  {
    post1: {
      text: "We had to fire our first team member Albert, just 3 months after he was hired",
      image: "/assets/linkedin/impressions-0e53bd72.png",
      impressions: "55,431",
    },
    post2: {
      text: "Albert received 12 job opportunities in 24 hours",
      image: "/assets/linkedin/villads-leth-d04d4547.png",
      impressions: "149,372",
    },
    growth: "2.7x",
  },
  {
    post1: {
      text: "I would LOVE to work from the 100th floor in New York City",
      image: "/assets/linkedin/founder-wilmo-6f6c7c3e.png",
      impressions: "42,060",
    },
    post2: {
      text: "I wanted to work from the 100th floor... So Bertram Thorslund invited me here",
      image: "/assets/linkedin/villads-leth-3f77dc8b.png",
      impressions: "102,606",
    },
    growth: "2.4x",
  },
]

export function LinkedInProgressSlide() {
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
            <TrendingUp className="w-4 h-4" />
            Rule #5
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Show <span className="text-[#0A66C2]">progress</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            People get invested in the <span className="font-medium text-foreground">story</span>, not the post.
            Follow-ups always outperform.
          </motion.p>
        </div>

        {/* Story Pairs */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {storyPairs.map((pair, pairIndex) => (
            <motion.div
              key={pairIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + pairIndex * 0.2 }}
              className="bg-card border border-border rounded-sm p-6"
            >
              <div className="grid md:grid-cols-[1fr,auto,1fr] gap-4 items-center">
                {/* Post 1 */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 relative rounded-sm overflow-hidden shrink-0 border border-border">
                    <Image
                      src={pair.post1.image}
                      alt="Post 1"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-foreground line-clamp-2">{pair.post1.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">{pair.post1.impressions} impressions</p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex flex-col items-center gap-1">
                  <ArrowRight className="w-6 h-6 text-[#0A66C2]" />
                  <span className="text-xs font-medium text-[#0A66C2]">{pair.growth}</span>
                </div>

                {/* Post 2 */}
                <div className="flex items-center gap-4 md:flex-row-reverse">
                  <div className="w-16 h-16 relative rounded-sm overflow-hidden shrink-0 border border-[#0A66C2]/30">
                    <Image
                      src={pair.post2.image}
                      alt="Post 2"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 md:text-right">
                    <p className="text-sm text-foreground font-medium line-clamp-2">{pair.post2.text}</p>
                    <p className="text-xs text-[#0A66C2] mt-1">{pair.post2.impressions} impressions</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-10 p-6 bg-[#0A66C2]/5 border border-[#0A66C2]/20 rounded-sm max-w-3xl mx-auto"
        >
          <h4 className="font-semibold text-foreground mb-2">Why it works:</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            LinkedIn&apos;s algorithm shows posts to circles of engagement. When you post a follow-up, 
            the people who saw your first post are already invested in the story — they have a 
            <span className="text-[#0A66C2] font-medium"> much higher engagement rate</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
