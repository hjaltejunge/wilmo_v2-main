"use client"

import { motion } from "framer-motion"
import { Hash, X, Check } from "lucide-react"

const metrics = [
  "Revenue",
  "Funding",
  "Valuation",
  "Customer count",
  "Money spent",
  "Time spent",
  "Integrations shipped",
]

export function LinkedInNumbersSlide() {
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
            <Hash className="w-4 h-4" />
            Rule #3
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Always use <span className="text-[#0A66C2]">numbers</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Quantify everything. Numbers make claims credible.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Metrics to quantify */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-sm p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">ALWAYS quantify:</h3>
            <div className="grid grid-cols-2 gap-3">
              {metrics.map((metric, i) => (
                <motion.div
                  key={metric}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0A66C2]" />
                  <span>{metric}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Good vs Bad Example */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            {/* Bad Example */}
            <div className="bg-card border border-red-500/30 rounded-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center">
                  <X className="w-4 h-4 text-red-500" />
                </div>
                <span className="text-sm font-medium text-red-500 uppercase tracking-wider">Bad</span>
              </div>
              <p className="text-muted-foreground italic">
                &quot;Wilmo just raised another huge investment at a great valuation&quot;
              </p>
            </div>

            {/* Good Example */}
            <div className="bg-card border border-green-500/30 rounded-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Check className="w-4 h-4 text-green-500" />
                </div>
                <span className="text-sm font-medium text-green-500 uppercase tracking-wider">Good</span>
              </div>
              <p className="text-foreground font-medium">
                &quot;Wilmo just raised <span className="text-[#0A66C2]">$190k</span> @ <span className="text-[#0A66C2]">$8m</span> valuation&quot;
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-block p-4 bg-[#0A66C2]/5 border border-[#0A66C2]/20 rounded-sm">
            <p className="text-lg font-serif text-foreground">
              Specific numbers = <span className="text-[#0A66C2]">credibility</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
