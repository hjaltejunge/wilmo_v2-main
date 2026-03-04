"use client"

import { motion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"

const tiers = [
  {
    name: "Basic",
    price: "$1,000",
    period: "/month",
    description: "Perfect for small teams getting started",
    features: ["1,000 tickets/month", "Standard integrations"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$3,000",
    period: "/month",
    description: "For growing businesses with higher volume",
    features: ["5,000 tickets/month", "Standard integrations"],
    highlight: true,
  },
  {
    name: "Advanced",
    price: "$5,000",
    period: "/month",
    description: "For established teams with complex needs",
    features: ["10,000 tickets/month", "Custom integrations (on request)"],
    highlight: false,
  },
]

const metrics = [
  { label: "LTV:CAC", value: "5:1", description: "Target ratio" },
  { label: "NRR", value: "120%+", description: "Net revenue retention" },
  { label: "Payback", value: "6 mo", description: "CAC payback period" },
]

export function BusinessModelSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Business Model
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Simple, transparent
            <br />
            <span className="text-primary">SaaS pricing</span>
          </motion.h2>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className={`relative p-6 lg:p-8 rounded-sm border ${
                tier.highlight
                  ? "bg-primary/5 border-primary"
                  : "bg-card border-border"
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-sm">
                  Most Popular
                </div>
              )}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-4xl lg:text-5xl font-serif font-medium text-foreground">
                    {tier.price}
                  </span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
              </div>
              <ul className="mt-6 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${tier.highlight ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Unit Economics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
            Unit Economics
          </h3>
          <div className="grid sm:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden">
            {metrics.map((item, i) => (
              <div
                key={item.label}
                className={`p-6 lg:p-8 bg-card text-center ${i < 2 ? "border-r border-border" : ""}`}
              >
                <div className="text-3xl lg:text-4xl font-serif font-medium text-primary">
                  {item.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-foreground">
                  {item.label}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Revenue model note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-6 bg-muted/50 border border-border rounded-sm"
        >
          <div className="flex items-start gap-4">
            <ArrowRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-foreground">Expansion Revenue Built-in</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                As customers grow, they naturally upgrade tiers. Overage fees for additional tickets create natural expansion.
                Average customer expands 40% within first year.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
