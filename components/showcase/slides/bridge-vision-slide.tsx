"use client"

import { motion } from "framer-motion"
import { Zap, Database, TrendingUp } from "lucide-react"

const reasons = [
  {
    icon: Database,
    title: "Why E-commerce",
    description: "Structured data, high volume, clear ROI",
  },
  {
    icon: Zap,
    title: "Why Now",
    description: "AI inflection point, first-mover in Nordic market",
  },
  {
    icon: TrendingUp,
    title: "Why Us",
    description: "78% automation vs 25% industry average",
  },
]

export function BridgeVisionSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Mission */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <div className="text-3xl font-serif text-primary mb-4">&ldquo;</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground max-w-4xl">
              By 2030, no humans should work in customer support
            </h2>
            <div className="text-3xl font-serif text-primary mt-4">&rdquo;</div>
          </motion.div>
        </div>

        {/* Why cards */}
        <div className="grid md:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden max-w-4xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className={`p-8 bg-card text-center ${i < 2 ? "md:border-r border-border" : ""}`}
            >
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <reason.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
