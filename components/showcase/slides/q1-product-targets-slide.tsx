"use client"

import { motion } from "framer-motion"
import { Zap, MessageSquare, Phone, Instagram, Puzzle, CheckCircle2 } from "lucide-react"

const channelTargets = [
  { name: "Live Chat", icon: MessageSquare, status: "launching" },
  { name: "Phone", icon: Phone, status: "build" },
  { name: "Instagram DM", icon: Instagram, status: "build" },
]

export function Q1ProductTargetsSlide() {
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
            Product Targets
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Ship <span className="text-primary">fast</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          {/* Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">New Channels</h3>
            </div>
            
            <div className="space-y-3">
              {channelTargets.map((channel, i) => (
                <motion.div
                  key={channel.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + 0.1 * i }}
                  className="p-5 bg-card border border-border rounded-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <channel.icon className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">{channel.name}</span>
                    </div>
                    {channel.status === "launching" ? (
                      <span className="inline-flex items-center gap-1 text-sm text-primary">
                        <CheckCircle2 className="w-4 h-4" />
                        Launching soon
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">To build</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Integrations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                <Puzzle className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Integrations Target</h3>
            </div>

            <div className="p-6 bg-card border border-border rounded-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="text-center">
                  <div className="text-4xl font-serif font-medium text-muted-foreground">30</div>
                  <div className="text-sm text-muted-foreground mt-1">Today</div>
                </div>
                <div className="text-3xl text-primary font-serif">→</div>
                <div className="text-center">
                  <div className="text-4xl font-serif font-medium text-primary">60</div>
                  <div className="text-sm text-muted-foreground mt-1">Target</div>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="h-3 bg-muted rounded-sm overflow-hidden">
                <div className="h-full w-1/2 bg-primary" />
              </div>
              <div className="text-center mt-2 text-sm text-muted-foreground">
                50% complete
              </div>
            </div>

            {/* Pace callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-4 p-5 bg-primary/5 border border-primary/20 rounded-sm"
            >
              <div className="text-center">
                <div className="text-3xl font-serif font-medium text-primary">1</div>
                <div className="text-sm text-muted-foreground mt-1">
                  integration every <span className="text-foreground font-medium">2 days</span>
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  for the rest of Q1
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 max-w-2xl mx-auto text-center"
        >
          <p className="text-lg text-muted-foreground">
            Every channel and integration we ship <span className="text-foreground font-medium">unlocks new revenue</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
