"use client"

import { motion } from "framer-motion"
import { AlertCircle, MessageSquare, Phone, Facebook, Puzzle } from "lucide-react"

const missingChannels = [
  { name: "Live Chat", status: "Almost launched", icon: MessageSquare },
  { name: "Phone", status: "Not started", icon: Phone },
  { name: "Facebook, Instagram, WhatsApp", status: "Not started", icon: Facebook },
]

export function Q1ProductRoadblocksSlide() {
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
            Product Roadblocks
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            What&apos;s holding
            <br />
            <span className="text-primary">us back</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          {/* Missing Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Missing Channels</h3>
            </div>
            
            <div className="space-y-3">
              {missingChannels.map((channel, i) => (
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
                      <channel.icon className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium text-foreground">{channel.name}</span>
                    </div>
                    <span className={`text-sm ${channel.status === "Almost launched" ? "text-primary" : "text-muted-foreground"}`}>
                      {channel.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Missing Integrations */}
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
              <h3 className="text-lg font-semibold text-foreground">Integrations</h3>
            </div>

            <div className="p-6 bg-card border border-border rounded-sm">
              <div className="text-center">
                <div className="text-5xl font-serif font-medium text-foreground">30</div>
                <div className="text-sm text-muted-foreground mt-2">Current integrations</div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-dashed border-border">
                <p className="text-sm text-muted-foreground text-center">
                  Every integration unlocks new customer segments.
                  <br />
                  More integrations = more addressable market.
                </p>
              </div>
            </div>

            {/* Progress from start */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-4 p-5 bg-primary/5 border border-primary/20 rounded-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Jan 1st</div>
                  <div className="text-xl font-serif font-medium text-foreground">12</div>
                </div>
                <div className="text-2xl text-primary">→</div>
                <div>
                  <div className="text-sm text-muted-foreground">Today</div>
                  <div className="text-xl font-serif font-medium text-primary">30</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Growth</div>
                  <div className="text-xl font-serif font-medium text-primary">+150%</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground">
            These gaps are costing us deals. <span className="text-foreground font-medium">Let&apos;s close them.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
