"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, ChevronDown } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useCurrency, currencies, formatPrice } from "@/components/pricing/currency-context"

const plans = [
  {
    name: "Basic",
    description: "Perfect for small teams getting started",
    price: { monthly: 1000, annual: null },
    features: [
      "1,000 tickets / month",
      "Standard integrations",
    ],
    cta: "Book a Demo",
    popular: false,
  },
  {
    name: "Pro",
    description: "For growing businesses with higher volume",
    price: { monthly: 3000, annual: null },
    features: [
      "5,000 tickets / month",
      "Standard integrations",
    ],
    cta: "Book a Demo",
    popular: true,
  },
  {
    name: "Advanced",
    description: "For established teams with complex needs",
    price: { monthly: 5000, annual: null },
    features: [
      "10,000 tickets / month",
      "Custom integrations (on request)",
    ],
    cta: "Book a Demo",
    popular: false,
  },
  {
    name: "Enterprise",
    description: "For large organizations at scale",
    price: { monthly: 10000, annual: null },
    features: [
      "25,000 tickets / month",
      "Custom integrations (on request)",
    ],
    cta: "Book a Demo",
    popular: false,
  },
]

export function PricingCards() {
  const { selectedCurrency, setSelectedCurrency } = useCurrency()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  return (
    <section className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Currency Selector */}
        <div className="flex justify-end mb-6">
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-sm border border-border bg-card hover:bg-muted transition-colors text-sm font-medium"
            >
              <span>{selectedCurrency.code}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {isDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-1 w-48 rounded-sm border border-border bg-card shadow-lg z-20">
                  {currencies.map((currency) => (
                    <button
                      key={currency.code}
                      onClick={() => {
                        setSelectedCurrency(currency)
                        setIsDropdownOpen(false)
                      }}
                      className={`w-full px-4 py-2.5 text-left text-sm hover:bg-muted transition-colors flex items-center justify-between ${
                        selectedCurrency.code === currency.code ? "bg-primary/5 text-primary" : ""
                      }`}
                    >
                      <span>{currency.name}</span>
                      <span className="text-muted-foreground">{currency.code}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Pricing Cards - using subgrid for automatic row alignment */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 grid-rows-[repeat(4,auto)] md:grid-rows-[repeat(8,auto)] lg:grid-rows-[repeat(4,auto)] gap-0 border border-border rounded overflow-hidden">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className={`relative p-6 lg:p-8 grid grid-rows-subgrid row-span-4 ${
                i % 2 === 0 && i < plans.length - 1 ? "md:border-r border-border" : ""
              } ${
                i < 3 ? "lg:border-r border-border" : ""
              } ${plan.popular ? "bg-primary/5" : "bg-card"}`}
            >
              {plan.popular && <span className="absolute top-0 left-0 right-0 h-1 bg-primary" />}

              {/* Header section */}
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                  {plan.popular && (
                    <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-xs font-medium">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              {/* Price section */}
              <div className="mt-6">
                {plan.price.monthly ? (
                  <div className="flex items-baseline gap-1 flex-wrap">
                    <span className="text-4xl font-bold text-foreground">
                      {formatPrice(plan.price.monthly, selectedCurrency)}
                    </span>
                    <span className="text-muted-foreground text-sm">/ month</span>
                  </div>
                ) : (
                  <div className="text-4xl font-bold text-foreground">Custom</div>
                )}
              </div>

              {/* Features list */}
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <div className="mt-8 self-end">
                <Link href="/demo" className="block">
                  <Button variant={plan.popular ? "primary" : "outline"} className="w-full">
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/*<motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center text-sm text-muted-foreground"
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>*/}
      </div>
    </section>
  )
}
