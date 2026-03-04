"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Store, Ticket, TrendingUp } from "lucide-react"

export function ConfViamajaIntroSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Case Study
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Viamaja
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Dansk e-commerce virksomhed der sælger alt til hjemmet
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-border">
              <Image
                src="/assets/case/viamaja-product-1.webp"
                alt="Viamaja produkter"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="order-1 lg:order-2 space-y-6"
          >
            <div className="p-6 bg-card border border-border rounded-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-3xl font-serif font-medium text-primary">200M kr.</div>
                  <p className="text-sm text-muted-foreground">årlig omsætning</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-card border border-border rounded-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                  <Ticket className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-3xl font-serif font-medium text-primary">70.000</div>
                  <p className="text-sm text-muted-foreground">tickets om året</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-card border border-border rounded-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                  <Store className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-3xl font-serif font-medium text-primary">Alt til hjemmet</div>
                  <p className="text-sm text-muted-foreground">bolig, have, køkken & mere</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
