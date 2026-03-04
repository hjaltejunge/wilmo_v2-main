"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Clock, Bot, Zap } from "lucide-react"
import { BRAND } from "@/lib/asset-paths"

export function ConfWilmoIntroSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <Image
              src={BRAND.logo}
              alt="Wilmo"
              width={80}
              height={80}
              className="mx-auto"
            />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            <span className="text-primary">AI-baseret</span> kundeservice
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-xl text-muted-foreground"
          >
            Vi bygger en Zendesk konkurrent, til AI agenter
          </motion.p>
        </div>

        {/* Main Goal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="p-8 lg:p-10 bg-primary/5 border border-primary/20 rounded-sm text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-primary" />
              <Bot className="w-6 h-6 text-primary" />
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xl lg:text-2xl font-serif text-foreground">
              Vores mål er at svare <span className="text-primary font-medium">alle</span> kundehenvendelser
            </p>
            <p className="text-xl lg:text-2xl font-serif text-foreground mt-2">
              <span className="text-primary font-medium">24 timer i døgnet</span> på under{" "}
              <span className="text-primary font-medium">5 minutter</span>
            </p>
            <div className="mt-6 pt-6 border-t border-primary/20">
              <p className="text-lg text-muted-foreground">
                Og deraf kunne <span className="text-foreground font-medium">fjerne mennesker</span> i supporten
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
