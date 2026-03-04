"use client"

import { motion } from "framer-motion"
import { Zap, Database, ShoppingCart, Truck, Warehouse, MessageSquare, ArrowRight } from "lucide-react"

const integrations = [
  { icon: ShoppingCart, label: "Shop Data" },
  { icon: Truck, label: "Shipping" },
  { icon: Warehouse, label: "Warehouse" },
  { icon: MessageSquare, label: "Helpdesk" },
]

const capabilities = [
  "Instant answers with real-time order & shipping data",
  "Automated refunds, cancellations, and order updates",
  "24/7 multilingual support without scaling team",
  "Seamless human handoff for complex issues",
]

export function SolutionSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Text */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-medium text-primary uppercase tracking-wider"
            >
              The Solution
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground"
            >
              Wilmo connects
              <br />
              <span className="text-primary">everything</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground leading-relaxed"
            >
              Unlike traditional chatbots, Wilmo integrates directly with your shop,
              shipping carriers, warehouse systems, and helpdesk—giving AI the context
              and permissions to actually resolve tickets.
            </motion.p>

            {/* Capabilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 space-y-3"
            >
              {capabilities.map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-3 bg-primary/5 border border-primary/10 rounded-sm"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right side - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            {/* Integration hub visual */}
            <div className="relative p-8 lg:p-12">
              {/* Center Wilmo Logo */}
              <div className="relative mx-auto w-32 h-32 rounded-sm bg-primary flex items-center justify-center z-10">
                <Zap className="w-12 h-12 text-primary-foreground" />
                <span className="absolute -bottom-8 text-sm font-medium text-foreground">Wilmo AI</span>
              </div>

              {/* Integration nodes */}
              <div className="absolute inset-0 flex items-center justify-center">
                {integrations.map((item, i) => {
                  const angle = (i * 90 - 45) * (Math.PI / 180)
                  const radius = 140
                  const x = Math.cos(angle) * radius
                  const y = Math.sin(angle) * radius

                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="absolute flex flex-col items-center"
                      style={{
                        transform: `translate(${x}px, ${y}px)`,
                      }}
                    >
                      <div className="w-16 h-16 rounded-sm border border-border bg-card flex items-center justify-center">
                        <item.icon className="w-7 h-7 text-muted-foreground" />
                      </div>
                      <span className="mt-2 text-xs text-muted-foreground font-medium">
                        {item.label}
                      </span>
                    </motion.div>
                  )
                })}
              </div>

              {/* Connecting lines */}
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
                {integrations.map((_, i) => {
                  const angle = (i * 90 - 45) * (Math.PI / 180)
                  const radius = 100
                  const x = Math.cos(angle) * radius
                  const y = Math.sin(angle) * radius
                  const centerX = "50%"
                  const centerY = "50%"

                  return (
                    <motion.line
                      key={i}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 0.3 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                      x1={centerX}
                      y1={centerY}
                      x2={`calc(50% + ${x}px)`}
                      y2={`calc(50% + ${y}px)`}
                      stroke="hsl(var(--primary))"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  )
                })}
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
