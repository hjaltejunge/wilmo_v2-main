"use client"

import { motion } from "framer-motion"
import { Calendar, Euro, Puzzle, Users } from "lucide-react"

const metrics = [
  {
    icon: Euro,
    value: "€500",
    label: "MRR",
    description: "Monthly recurring revenue",
  },
  {
    icon: Puzzle,
    value: "12",
    label: "Integrations",
    description: "Connected platforms",
  },
  {
    icon: Users,
    value: "2",
    label: "Team",
    description: "Villads + Albert",
  },
]

export function Q1StartSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Starting Point
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Where we started
            <br />
            <span className="text-primary">January 1st, 2026</span>
          </motion.h2>
        </div>

        {/* Metrics Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden">
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className={`p-8 lg:p-10 bg-card text-center ${i < 2 ? "md:border-r border-border" : ""}`}
              >
                <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <metric.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-4xl lg:text-5xl font-serif font-medium text-foreground">
                  {metric.value}
                </div>
                <div className="mt-2 text-sm font-semibold text-foreground uppercase tracking-wider">
                  {metric.label}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {metric.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Date indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-2 text-muted-foreground"
          >
            <Calendar className="w-4 h-4" />
            <span className="text-sm">30 days ago</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
