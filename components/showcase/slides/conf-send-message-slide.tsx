"use client"

import { motion } from "framer-motion"
import { MessageSquare, Send, Copy } from "lucide-react"

export function ConfSendMessageSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-sm bg-primary/10 text-primary text-sm font-medium px-4 py-2 mb-6"
          >
            <MessageSquare className="w-4 h-4" />
            Step 3
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Svar på emailen
          </motion.h2>
        </div>

        {/* Message to send */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-card border-2 border-primary rounded-sm overflow-hidden">
            {/* Compose header */}
            <div className="p-4 border-b border-border bg-primary/5">
              <div className="flex items-center gap-2">
                <Send className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">Svar til Viamaja</span>
              </div>
            </div>
            
            {/* Message */}
            <div className="p-8 text-center">
              <p className="text-3xl sm:text-4xl font-serif text-foreground">
                &quot;Kan i annullere denne ordre?&quot;
              </p>
            </div>
          </div>
        </motion.div>

        {/* Copy hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-sm text-sm text-muted-foreground">
            <Copy className="w-4 h-4" />
            Kopier beskeden og svar på ordrebekræftelsen
          </div>
        </motion.div>

        {/* Big arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex justify-center"
        >
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
            <Send className="w-8 h-8 text-primary-foreground" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-center text-lg text-muted-foreground"
        >
          Tryk send!
        </motion.p>
      </div>
    </section>
  )
}
