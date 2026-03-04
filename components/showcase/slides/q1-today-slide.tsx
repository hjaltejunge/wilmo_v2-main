"use client"

import { motion } from "framer-motion"
import { TrendingUp, Euro, Puzzle, Users, ArrowUp } from "lucide-react"

const metrics = [
  {
    icon: Euro,
    value: "€1,300",
    label: "MRR",
    change: "+160%",
    previous: "€500",
  },
  {
    icon: Puzzle,
    value: "30",
    label: "Integrations",
    change: "+150%",
    previous: "12",
  },
  {
    icon: Users,
    value: "3",
    label: "Team",
    change: "+50%",
    previous: "2",
  },
]

const newCustomers = [
  { name: "Bareen", mrr: "€200" },
  { name: "Matchwinner", mrr: "€300" },
]

export function Q1TodaySlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Current Status
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Where we are
            <br />
            <span className="text-primary">today</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Metrics */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Key Metrics
            </h3>
            <div className="space-y-4">
              {metrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="p-6 bg-card border border-border rounded-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                        <metric.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-3xl font-serif font-medium text-foreground">
                          {metric.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {metric.label}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 text-primary font-medium">
                        <ArrowUp className="w-4 h-4" />
                        {metric.change}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        from {metric.previous}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - New Customers */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              New Customers Closed
            </h3>
            <div className="space-y-4">
              {newCustomers.map((customer, i) => (
                <motion.div
                  key={customer.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + 0.1 * i }}
                  className="p-6 bg-card border border-border rounded-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-lg font-semibold text-foreground">
                        {customer.name}
                      </span>
                    </div>
                    <span className="text-lg font-medium text-primary">
                      {customer.mrr} MRR
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Team update */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-sm"
            >
              <h4 className="text-sm font-medium text-foreground mb-3">Team Update</h4>
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">Lasse Markussen</span> joined January 1st
              </p>
            </motion.div>

            {/* Summary stat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-4 p-6 bg-card border border-border rounded-sm text-center"
            >
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                In 30 days we&apos;ve grown
              </div>
              <div className="mt-2 text-4xl font-serif font-medium text-primary">
                +160%
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
