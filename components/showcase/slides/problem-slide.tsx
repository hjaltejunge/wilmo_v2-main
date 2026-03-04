"use client"

import { motion } from "framer-motion"
import { Clock, DollarSign, HeadphonesIcon, TrendingDown } from "lucide-react"

const problems = [
  {
    icon: Clock,
    stat: "4+ hrs",
    title: "Response Time",
    description: "Customers wait hours for simple questions while agents manually search multiple systems.",
  },
  {
    icon: DollarSign,
    stat: "$15-25",
    title: "Cost per Ticket",
    description: "Human support is expensive. Every ticket processed manually costs time and money.",
  },
  {
    icon: HeadphonesIcon,
    stat: "85%",
    title: "Repetitive Tickets",
    description: "'Where is my order?' questions dominate—yet most chatbots can't access real-time data.",
  },
  {
    icon: TrendingDown,
    stat: "3.5x",
    title: "Scaling Cost",
    description: "Support costs grow 3.5x faster than revenue as brands scale, destroying margins.",
  },
]

export function ProblemSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-destructive uppercase tracking-wider"
          >
            The Problem
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground text-balance"
          >
            E-commerce support
            <br />
            <span className="text-destructive">is fundamentally broken</span>
          </motion.h2>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid md:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden">
          {problems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className={`p-8 lg:p-10 bg-card ${i < 2 ? "border-b border-border" : ""} ${i % 2 === 0 ? "md:border-r border-border" : ""}`}
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-sm bg-destructive/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-7 h-7 text-destructive" />
                </div>
                <div>
                  <div className="text-3xl font-serif font-medium text-destructive">
                    {item.stat}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Traditional chatbots fail because they lack{" "}
            <span className="text-foreground font-medium">real-time data access</span> and{" "}
            <span className="text-foreground font-medium">permission to take action</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
