"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Clock, DollarSign, Layers, Zap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/patterns"

const problems = [
  {
    icon: Clock,
    problem: "Slow Response Times",
    description:
      "Customers wait hours for answers to simple questions like 'Where is my order?' while your team manually looks up information across multiple systems.",
  },
  {
    icon: DollarSign,
    problem: "Rising Support Costs",
    description:
      "Support teams are expensive. Every ticket handled manually costs time and resources that could be better allocated elsewhere in your business.",
  },
  {
    icon: Layers,
    problem: "Missing Context",
    description:
      "Existing AI chatbots lack real-time integrations. Without access to your orders, shipping, and warehouse data, they can't actually help customers.",
  },
  {
    icon: Zap,
    problem: "No Automated Actions",
    description:
      "Most helpdesks can only reply. They can't process refunds, update shipping info, or check stock levels—leaving your team to do it manually.",
  },
]

const wilmoSolutions = [
  "Instant answers with real-time order & shipping data",
  "Automated refunds, cancellations, and order updates",
  "One unified dashboard instead of 8 browser tabs",
  "24/7 support without scaling your team",
]

export function ProblemSection() {
  return (
    <section className="py-24 lg:py-32 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          label="The Problem"
          title="Your support team is drowning in tickets"
          description="E-commerce support is broken. Simple questions take too long for a response, while customers expect immediate answers. Costs keep rising, and existing tools don't have the context or capabilities to actually help."
        />

        {/* Problems Grid */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {problems.map((item, i) => (
            <motion.div
              key={item.problem}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="p-6 lg:p-8 bg-card border border-border rounded-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-destructive/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{item.problem}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Solution Preview */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 p-8 lg:p-12 bg-primary/5 border border-primary/20 rounded-sm"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">The Solution</span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-serif font-medium tracking-tight text-foreground">
                Wilmo connects everything
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Unlike traditional chatbots, Wilmo integrates directly with your shop, shipping carriers,
                warehouse systems, and helpdesk—giving AI the context and permissions to actually resolve tickets.
              </p>
              <Link href="/product" className="inline-block mt-6">
                <Button variant="primary" size="md" className="gap-2">
                  See How It Works
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="space-y-3">
              {wilmoSolutions.map((solution, i) => (
                <motion.div
                  key={solution}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + 0.1 * i }}
                  className="flex items-center gap-3 p-4 bg-card border border-border rounded-sm"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-foreground">{solution}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
