"use client"

import { motion } from "framer-motion"
import { useEffect, useState, useRef } from "react"
import { TrendingUp, Zap, Clock, DollarSign } from "lucide-react"

const metrics = [
  {
    value: "78%",
    label: "Tickets on Autopilot",
    description: "Achieved in just 26 days with Viamaja",
    icon: Zap,
  },
  {
    value: "€160K+",
    label: "Annual Savings",
    description: "1.2M DKK saved per year per client",
    icon: DollarSign,
  },
  {
    value: "86%",
    label: "Faster Resolution",
    description: "From hours to minutes",
    icon: Clock,
  },
  {
    value: "5 min",
    label: "Migration Time",
    description: "From any helpdesk to Wilmo",
    icon: TrendingUp,
  },
]

const comparisons = [
  { label: "Wilmo AI", value: 78, isPrimary: true },
  { label: "Industry average", value: 25, isPrimary: false },
  { label: "Traditional chatbots", value: 12, isPrimary: false },
]

export function TractionSlide() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Traction
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Proven results with
            <br />
            <span className="text-primary">real customers</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Metrics Grid */}
          <div className="grid grid-cols-2 gap-6">
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="p-6 bg-card border border-border rounded-sm"
              >
                <metric.icon className="w-6 h-6 text-primary mb-3" />
                <div className="text-3xl lg:text-4xl font-serif font-medium text-foreground">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-foreground">
                  {metric.label}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {metric.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right - Comparison Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Automation Rate Comparison
            </h3>
            <div className="space-y-0">
              {comparisons.map((item, i) => (
                <div key={item.label}>
                  <div className="border-t border-dashed border-border" />
                  <div className="py-4 flex items-center gap-4">
                    <span
                      className={`text-sm font-medium w-36 shrink-0 ${
                        item.isPrimary ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {item.label}
                    </span>
                    <div className="flex-1 relative h-4">
                      <div
                        className="absolute left-0 h-full overflow-hidden transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${item.value}%` : "0%",
                          transitionDelay: `${0.4 + i * 0.15}s`,
                        }}
                      >
                        <div
                          className="h-full w-full"
                          style={{
                            background: item.isPrimary
                              ? `repeating-linear-gradient(90deg, hsl(var(--primary)) 0px, hsl(var(--primary)) 2px, transparent 2px, transparent 6px)`
                              : `repeating-linear-gradient(90deg, hsl(var(--muted-foreground) / 0.4) 0px, hsl(var(--muted-foreground) / 0.4) 2px, transparent 2px, transparent 6px)`,
                            maskImage: "linear-gradient(to right, transparent 0%, black 30%, black 100%)",
                            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 30%, black 100%)",
                          }}
                        />
                      </div>
                    </div>
                    <span
                      className={`text-sm font-medium tabular-nums w-12 text-right ${
                        item.isPrimary ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {item.value}%
                    </span>
                  </div>
                </div>
              ))}
              <div className="border-t border-dashed border-border" />
            </div>

            {/* Case Study callout */}
            <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-sm">
              <div className="flex items-start gap-4">
                <div className="text-3xl font-serif text-primary">&ldquo;</div>
                <div>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    Wilmo completely transformed our customer support. We went from drowning in tickets to having 78% handled automatically within a month.
                  </p>
                  <p className="mt-3 text-sm font-medium text-foreground">
                    — Viamaja, E-commerce Brand
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
