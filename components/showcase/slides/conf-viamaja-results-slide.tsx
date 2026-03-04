"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Bot, Banknote, ThumbsUp, Clock } from "lucide-react"
import { CUSTOMERS } from "@/lib/asset-paths"

export function ConfViamajaResultsSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <Image
              src={CUSTOMERS.viamajaLogo}
              alt="Viamaja"
              width={120}
              height={40}
              className="h-8 w-auto"
            />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Resultatet hos <span className="text-primary">Viamaja</span>
          </motion.h2>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center p-6 bg-card border border-border rounded-sm"
          >
            <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <div className="text-4xl font-serif font-medium text-primary mb-2">85%</div>
            <p className="text-sm text-muted-foreground">
              af tickets på <span className="text-foreground font-medium">Autopilot</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="text-center p-6 bg-card border border-border rounded-sm"
          >
            <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div className="text-4xl font-serif font-medium text-primary mb-2">89%</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">hurtigere</span> svartid
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              37t → 4t gennemsnit
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center p-6 bg-card border border-border rounded-sm"
          >
            <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Banknote className="w-6 h-6 text-primary" />
            </div>
            <div className="text-4xl font-serif font-medium text-primary mb-2">1.2M</div>
            <p className="text-sm text-muted-foreground">
              DKK sparet <span className="text-foreground font-medium">om året</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="text-center p-6 bg-card border border-border rounded-sm"
          >
            <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <ThumbsUp className="w-6 h-6 text-primary" />
            </div>
            <div className="text-4xl font-serif font-medium text-primary mb-2">↑</div>
            <p className="text-sm text-muted-foreground">
              Kunder er <span className="text-foreground font-medium">gladere for AI</span>
            </p>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="p-8 bg-primary/5 border border-primary/20 rounded-sm">
            <blockquote className="text-xl font-serif text-foreground text-center italic">
              &quot;Det er fantastisk at se hvor hurtigt det skaber værdi — både for kunderne og for teamet.&quot;
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <Image
                  src={CUSTOMERS.viamajaSoren}
                  alt="Søren Nielsen"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">Søren Nielsen</div>
                <div className="text-sm text-muted-foreground">Ejer, Viamaja</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
