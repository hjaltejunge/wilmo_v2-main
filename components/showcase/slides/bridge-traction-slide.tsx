"use client"

import { motion } from "framer-motion"

export function BridgeTractionSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* From */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
              From
            </div>
            <div className="text-5xl sm:text-6xl lg:text-7xl font-serif font-medium text-muted-foreground">
              €6K <span className="text-3xl sm:text-4xl">ARR</span>
            </div>
          </motion.div>

          {/* Arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="my-8 text-4xl text-primary"
          >
            ↓
          </motion.div>

          {/* To */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
              To
            </div>
            <div className="text-6xl sm:text-7xl lg:text-8xl font-serif font-medium text-primary">
              €79K <span className="text-4xl sm:text-5xl">ARR</span>
            </div>
          </motion.div>

          {/* In January */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12"
          >
            <span className="text-xl sm:text-2xl text-muted-foreground">
              In <span className="text-foreground font-medium">January</span>
            </span>
          </motion.div>

          {/* Growth multiplier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-16 inline-block px-6 py-3 bg-primary/10 border border-primary/20 rounded-sm"
          >
            <span className="text-2xl font-serif font-medium text-primary">13x</span>
            <span className="text-muted-foreground ml-2">growth</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
