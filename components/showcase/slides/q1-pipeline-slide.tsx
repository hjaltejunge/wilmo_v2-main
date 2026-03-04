"use client"

import { motion } from "framer-motion"
import { Target, Building2, ArrowRight } from "lucide-react"

const pipeline = [
  { name: "Molly og My", mrr: 2000 },
  { name: "Møbelkompagniet", mrr: 2000 },
  { name: "Shop Group", mrr: 500 },
  { name: "Netlingeri", mrr: 500 },
  { name: "Oversized Lifting Club", mrr: 300 },
]

const totalPipeline = pipeline.reduce((sum, item) => sum + item.mrr, 0)
const currentMrr = 1300
const projectedMrr = currentMrr + totalPipeline
const targetMrr = 15000

export function Q1PipelineSlide() {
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
            Sales Pipeline
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Scheduled to
            <br />
            <span className="text-primary">close Q1</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Pipeline List */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Pipeline Customers
            </h3>
            <div className="border border-border rounded-sm overflow-hidden">
              {pipeline.map((customer, i) => (
                <motion.div
                  key={customer.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className={`p-5 bg-card flex items-center justify-between ${i < pipeline.length - 1 ? "border-b border-border" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-foreground">
                      {customer.name}
                    </span>
                  </div>
                  <span className="text-primary font-medium">
                    €{customer.mrr.toLocaleString()}
                  </span>
                </motion.div>
              ))}
              {/* Total row */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="p-5 bg-primary/5 flex items-center justify-between"
              >
                <span className="font-semibold text-foreground">
                  Total Pipeline
                </span>
                <span className="text-xl font-serif font-medium text-primary">
                  €{totalPipeline.toLocaleString()}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Right - Projection */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Revenue Projection
            </h3>
            
            {/* Current + Pipeline = Projected */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-card border border-border rounded-sm"
            >
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Current</div>
                  <div className="text-2xl font-serif font-medium text-foreground">
                    €{currentMrr.toLocaleString()}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">+ Pipeline</div>
                  <div className="text-2xl font-serif font-medium text-foreground">
                    €{totalPipeline.toLocaleString()}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Projected</div>
                  <div className="text-2xl font-serif font-medium text-primary">
                    €{projectedMrr.toLocaleString()}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Gap to target */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-6 p-6 bg-card border border-border rounded-sm"
            >
              <div className="flex items-center gap-4 mb-4">
                <Target className="w-6 h-6 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">Q1 Target</div>
                  <div className="text-3xl font-serif font-medium text-foreground">
                    €{targetMrr.toLocaleString()} MRR
                  </div>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="mt-4">
                <div className="h-3 bg-muted rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-1000"
                    style={{ width: `${(projectedMrr / targetMrr) * 100}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {Math.round((projectedMrr / targetMrr) * 100)}% with pipeline
                  </span>
                  <span className="text-foreground font-medium">
                    Gap: €{(targetMrr - projectedMrr).toLocaleString()}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="mt-6 p-5 bg-primary/5 border border-primary/20 rounded-sm"
            >
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">€{(targetMrr - projectedMrr).toLocaleString()} more</span> needed to hit Q1 target.
                <br />
                That&apos;s roughly 4-5 more customers at average deal size.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
