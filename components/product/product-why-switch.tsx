"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Layers, Zap, LayoutDashboard, ArrowRight } from "lucide-react"
import { SectionHeader } from "@/components/patterns"

const advantages = [
  {
    icon: Layers,
    title: "Complete Customer Context",
    description:
      "Most helpdesks only show conversation history. Wilmo integrates with your shop, shipping, warehouse, and returns systems to give you the full picture.",
    examples: ["Shopify, Magento, Traede", "Shipmondo, PostNord, GLS", "Warehouse & returns data"],
    link: { href: "/integrations", label: "See all integrations" },
  },
  {
    icon: Zap,
    title: "Automated Actions",
    description:
      "Traditional helpdesks can only respond. Wilmo can act on behalf of your customers automatically.",
    examples: ["Process refunds automatically", "Update shipping information", "Check warehouse stock levels"],
    link: { href: "/product#use-cases", label: "See demos" },
  },
  {
    icon: LayoutDashboard,
    title: "One Dashboard, Not Twenty",
    description:
      "Your agents don't need multiple browser tabs open. All data from your systems flows into one unified view.",
    examples: ["No more tab switching", "Everything in context", "Faster resolution times"],
  },
]

export function ProductWhySwitch() {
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
              {"link" in advantage && advantage.link && (
                <Link
                  href={advantage.link.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  {advantage.link.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
