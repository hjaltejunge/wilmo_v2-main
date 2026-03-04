"use client"

import { motion } from "framer-motion"
import { TrendingUp, Users, Euro, Calendar } from "lucide-react"

export function ConfTractionSlide() {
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
            Wilmo Traction
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            De seneste <span className="text-primary">2 måneder</span>
          </motion.h2>
        </div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden max-w-4xl mx-auto">
          {/* Funding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 lg:p-10 bg-card border-b border-border md:border-r"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <Euro className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Rejst kapital</div>
                <div className="text-4xl font-serif font-medium text-foreground">2.2M DKK</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  Senest til <span className="text-primary font-medium">50M DKK</span> valuation
                </div>
              </div>
            </div>
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-8 lg:p-10 bg-card border-b border-border"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Team</div>
                <div className="text-4xl font-serif font-medium text-foreground">
                  <span className="text-muted-foreground">2</span>
                  <span className="mx-2">→</span>
                  <span className="text-primary">5</span>
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  medarbejdere
                </div>
              </div>
            </div>
          </motion.div>

          {/* ARR */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-8 lg:p-10 bg-card border-b md:border-b-0 md:border-r border-border"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Omsætning</div>
                <div className="text-4xl font-serif font-medium text-foreground">
                  <span className="text-muted-foreground">75K</span>
                  <span className="mx-2">→</span>
                  <span className="text-primary">635K</span>
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  DKK ARR (årlig omsætning)
                </div>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="p-8 lg:p-10 bg-card"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Tidsperiode</div>
                <div className="text-4xl font-serif font-medium text-primary">8.5x</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  ARR vækst på 2 måneder
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
