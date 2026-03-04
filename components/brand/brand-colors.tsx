"use client"

import { motion } from "framer-motion"

const brandColors = [
  { name: "Primary Teal", hex: "#0d9488", class: "bg-primary" },
  { name: "Dark", hex: "#1a1a2e", class: "bg-wilmo-dark" },
  { name: "Light Teal", hex: "#e6f7f5", class: "bg-primary/10" },
  { name: "White", hex: "#ffffff", class: "bg-white border" },
]

export function BrandColors() {
  return (
    <section className="py-16 lg:py-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-serif font-medium text-foreground tracking-tight mb-4">
            Brand Colors
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Our color palette reflects our brand identity. Use these colors consistently across all materials.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {brandColors.map((color, index) => (
            <motion.div
              key={color.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="group"
            >
              <div
                className={`h-20 rounded-sm ${color.class} border-border mb-3`}
              />
              <p className="text-sm font-medium text-foreground">{color.name}</p>
              <p className="text-xs text-muted-foreground uppercase">{color.hex}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
