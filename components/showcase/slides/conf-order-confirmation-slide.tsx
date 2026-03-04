"use client"

import { motion } from "framer-motion"
import { Mail, CheckCircle } from "lucide-react"

export function ConfOrderConfirmationSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-sm bg-primary/10 text-primary text-sm font-medium px-4 py-2 mb-6"
          >
            <Mail className="w-4 h-4" />
            Step 2
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Modtag ordrebekræftelse
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-xl text-muted-foreground"
          >
            Tjek din email
          </motion.p>
        </div>

        {/* Email Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-card border border-border rounded-sm overflow-hidden">
            {/* Email Header */}
            <div className="p-4 border-b border-border bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-foreground">Viamaja</div>
                  <div className="text-sm text-muted-foreground">ordre@viamaja.dk</div>
                </div>
              </div>
            </div>
            
            {/* Email Content */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Tak for din ordre! 🎉
              </h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Hej!</p>
                <p>Vi har modtaget din ordre og den er klar til afhentning.</p>
                <div className="p-4 bg-muted/30 rounded-sm">
                  <div className="flex items-center justify-between">
                    <span>Ordre nummer:</span>
                    <span className="font-mono text-foreground">#12345</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Checkmark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex items-center justify-center gap-3"
        >
          <CheckCircle className="w-6 h-6 text-primary" />
          <span className="text-foreground font-medium">Har du modtaget din email?</span>
        </motion.div>
      </div>
    </section>
  )
}
