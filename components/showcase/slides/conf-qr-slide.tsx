"use client"

import { motion } from "framer-motion"
import { ShoppingCart } from "lucide-react"
import Image from "next/image"

export function ConfQrSlide() {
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
            <ShoppingCart className="w-4 h-4" />
            Step 1
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Scan QR koden
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-xl text-muted-foreground"
          >
            Læg en ordre til afhentning hos Viamaja
          </motion.p>
        </div>

        {/* QR Code Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-md mx-auto"
        >
          <div className="aspect-square bg-white border-4 border-border rounded-sm flex items-center justify-center p-8">
            <Image
              src="/assets/slides/demo-qr-code.png"
              alt="Scan for at bestille"
              width={400}
              height={400}
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col items-center gap-2 px-6 py-4 bg-card border border-border rounded-sm">
            <p className="text-foreground font-medium">Vælg &quot;Afhentning i butik&quot;</p>
            <p className="text-sm text-muted-foreground">Bestil hvad som helst — vi annullerer det bagefter</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
