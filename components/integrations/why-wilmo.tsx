"use client"

import { motion } from "framer-motion"
import { Layers, Zap, LayoutDashboard, ArrowRight, Check, X } from "lucide-react"
import { SectionHeader } from "@/components/patterns"

const advantages = [
  {
    icon: Layers,
    title: "Complete Customer Context",
    description:
      "Most helpdesks only show conversation history. Wilmo integrates with your shop, shipping, warehouse, and returns systems to give you the full picture.",
    examples: ["Shopify, Magento, Traede", "Shipmondo, PostNord, GLS", "Warehouse & returns data"],
  },
  {
    icon: Zap,
    title: "Automated Actions",
    description:
      "Traditional helpdesks can only respond. Wilmo can act on behalf of your customers automatically.",
    examples: ["Process refunds automatically", "Update shipping information", "Check warehouse stock levels"],
  },
  {
    icon: LayoutDashboard,
    title: "One Dashboard, Not Twenty",
    description:
      "Your agents don't need multiple browser tabs open. All data from your systems flows into one unified view.",
    examples: ["No more tab switching", "Everything in context", "Faster resolution times"],
  },
]

const comparisonItems = [
  { feature: "Order information", traditional: "Manual lookup", wilmo: "Automatic, real-time" },
  { feature: "Shipping tracking", traditional: "Copy/paste from carrier", wilmo: "Live tracking data" },
  { feature: "Warehouse status", traditional: "Not available", wilmo: "Native integration" },
  { feature: "Automated refunds", traditional: "No", wilmo: "Yes" },
]

export function WhyWilmo() {
  return (
    <section className="py-24 lg:py-32 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Why Switch?"
          title="What Wilmo does differently"
          description="Traditional helpdesks are ticket management systems built for humans. Wilmo is built for AI, so it understands your business and takes action."
        />

        {/* Advantages Grid */}
        <div className="mt-12 grid lg:grid-cols-3 gap-6">
          {advantages.map((advantage, i) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="p-6 lg:p-8 bg-card border border-border rounded-sm"
            >
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
                <advantage.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{advantage.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {advantage.description}
              </p>
              <ul className="mt-4 space-y-2">
                {advantage.examples.map((example) => (
                  <li key={example} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="w-3 h-3 text-primary shrink-0" />
                    {example}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-xl font-semibold text-foreground mb-6">Quick Comparison</h3>
          <div className="border border-border rounded-sm overflow-hidden">
            <div className="grid grid-cols-3 bg-muted/50 border-b border-border">
              <div className="p-4 text-sm font-medium text-foreground">Feature</div>
              <div className="p-4 text-sm font-medium text-muted-foreground border-l border-border">
                Traditional Helpdesks
              </div>
              <div className="p-4 text-sm font-medium text-primary border-l border-border">Wilmo</div>
            </div>
            {comparisonItems.map((item, i) => (
              <div
                key={item.feature}
                className={`grid grid-cols-3 ${i < comparisonItems.length - 1 ? "border-b border-border" : ""}`}
              >
                <div className="p-4 text-sm text-foreground bg-card">{item.feature}</div>
                <div className="p-4 text-sm text-muted-foreground bg-card border-l border-border">
                  <span className="flex items-center gap-2">
                    <X className="w-4 h-4 text-red-500 shrink-0" />
                    {item.traditional}
                  </span>
                </div>
                <div className="p-4 text-sm text-foreground bg-card border-l border-border font-medium">
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 shrink-0" />
                    {item.wilmo}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
