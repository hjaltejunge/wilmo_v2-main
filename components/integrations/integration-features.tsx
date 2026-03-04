"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import type { Integration } from "@/lib/integrations-data"

interface IntegrationFeaturesProps {
  integration: Integration
}

export function IntegrationFeatures({ integration }: IntegrationFeaturesProps) {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Capabilities
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
            What you can do with {integration.name}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Connect {integration.name} to unlock these powerful features for your customer support.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden">
          {integration.features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className={`p-6 lg:p-8 bg-card ${
                i % 2 === 0 ? "sm:border-r border-border" : ""
              } ${i < integration.features.length - 2 ? "border-b border-border" : ""} ${
                i === integration.features.length - 2 ? "sm:border-b-0 border-b" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
