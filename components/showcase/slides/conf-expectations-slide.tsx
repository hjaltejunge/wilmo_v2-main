"use client"

import { motion } from "framer-motion"
import { Users, Clock, Inbox } from "lucide-react"

export function ConfExpectationsSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Viamajas <span className="text-destructive">problem</span>
          </motion.h2>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center p-8 bg-card border border-border rounded-sm"
          >
            <div className="w-14 h-14 rounded-sm bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <Users className="w-7 h-7 text-destructive" />
            </div>
            <div className="text-4xl font-serif font-medium text-destructive mb-2">4</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">fuldtidsansatte</span> i kundeservice
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center p-8 bg-card border border-border rounded-sm"
          >
            <div className="w-14 h-14 rounded-sm bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-7 h-7 text-destructive" />
            </div>
            <div className="text-4xl font-serif font-medium text-destructive mb-2">37t</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">gennemsnitlig svartid</span> (1 dag 13 timer)
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center p-8 bg-card border border-border rounded-sm"
          >
            <div className="w-14 h-14 rounded-sm bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <Inbox className="w-7 h-7 text-destructive" />
            </div>
            <div className="text-4xl font-serif font-medium text-destructive mb-2">Aldrig</div>
            <p className="text-sm text-muted-foreground">
              nåede de <span className="text-foreground font-medium">inbox zero</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
