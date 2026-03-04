"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Mail, Sparkles, ArrowRight } from "lucide-react"
import { TEAM } from "@/lib/asset-paths"

const customers = [
  { name: "Coolshop", logo: "/assets/customers/alvas/coolshop-logo.png", dark: true },
  { name: "Bauhaus", logo: "/assets/customers/alvas/bauhaus-logo.png", dark: false },
  { name: "Shaping New Tomorrow", logo: "/assets/customers/alvas/shaping-new-tomorrow-logo.svg", dark: true },
  { name: "Planet Nusa", logo: "/assets/customers/alvas/planet-nusa-logo.png", dark: false },
  { name: "Sport24", logo: "/assets/customers/alvas/sport24-logo.png", dark: true },
]

export function ConfAlvasSlide() {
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
            Min baggrund
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Før Wilmo byggede jeg{" "}
            <span className="text-primary">Alvas.ai</span>
          </motion.h2>
        </div>

        {/* Alvas Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="p-8 lg:p-10 bg-card border border-border rounded-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-sm bg-secondary/50 flex items-center justify-center p-2">
                <Image
                  src={TEAM.alvasAi}
                  alt="Alvas AI Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-medium text-foreground">Alvas.ai</h3>
                <p className="text-muted-foreground">AI-løsning til email marketing</p>
              </div>
            </div>

            {/* What Alvas did */}
            <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20 rounded-sm mb-8">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <p className="text-foreground">
                AI på <span className="font-medium">autopilot</span> i en e-commerce kontekst
              </p>
            </div>

            {/* Customer Logos */}
            <div className="mb-8">
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-4">Kunder</p>
              <div className="grid grid-cols-5 gap-4">
                {customers.map((customer, i) => (
                  <motion.div
                    key={customer.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className={`h-12 flex items-center justify-center p-2 border border-border rounded-sm ${customer.dark ? "bg-foreground" : "bg-background"}`}
                  >
                    <Image
                      src={customer.logo}
                      alt={customer.name}
                      width={80}
                      height={32}
                      className="h-6 w-auto object-contain"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Exit */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-between p-4 bg-muted/50 border border-border rounded-sm"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-foreground font-medium">Solgte mine andele for 2 måneder siden</span>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
