"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Play, MessageSquare, Package, RefreshCcw, CheckCircle } from "lucide-react"
import { CASE } from "@/lib/asset-paths"

const demoSteps = [
  {
    icon: MessageSquare,
    step: "1",
    title: "Kunde sender besked",
    description: "\"Kan I annullere min ordre?\"",
  },
  {
    icon: Package,
    step: "2",
    title: "Wilmo slår ordre op",
    description: "Finder ordren i Shopify automatisk",
  },
  {
    icon: RefreshCcw,
    step: "3",
    title: "Wilmo annullerer",
    description: "Annullerer ordren direkte i systemet",
  },
  {
    icon: CheckCircle,
    step: "4",
    title: "Kunde får svar",
    description: "Bekræftelse sendes inden for 5 min",
  },
]

export function ConfDemoSlide() {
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
            Demo
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Hvordan Wilmo løser en{" "}
            <span className="text-primary">ticket</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          {/* Steps */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {demoSteps.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4 p-4 bg-card border border-border rounded-sm"
              >
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-primary font-medium">STEP {item.step}</span>
                  </div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Product Screenshot */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-border bg-card">
              <Image
                src={CASE.viamajaProduct1}
                alt="Wilmo Dashboard"
                fill
                className="object-cover"
              />
            </div>
            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors">
                <Play className="w-6 h-6 text-primary-foreground ml-1" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom stat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-4 bg-primary/5 border border-primary/20 rounded-sm">
            <span className="text-3xl font-serif font-medium text-primary">1h 33m</span>
            <span className="text-muted-foreground">gennemsnitlig svartid med Wilmo AI</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
