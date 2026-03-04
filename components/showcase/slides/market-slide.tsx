"use client"

import { motion } from "framer-motion"

const marketData = [
  {
    label: "TAM",
    value: "$36B",
    description: "Global customer service software market by 2027",
    percentage: 100,
  },
  {
    label: "SAM",
    value: "$12B",
    description: "E-commerce customer support segment",
    percentage: 33,
  },
  {
    label: "SOM",
    value: "$800M",
    description: "Mid-market e-commerce brands in target regions",
    percentage: 7,
  },
]

const trends = [
  { value: "27%", label: "CAGR", description: "Customer service AI market growth" },
  { value: "5.5M", label: "E-commerce stores", description: "In North America & Europe alone" },
  { value: "73%", label: "Brands", description: "Planning AI support investment in 2024" },
]

export function MarketSlide() {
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
            Market Opportunity
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Massive, growing market
            <br />
            <span className="text-primary">ready for disruption</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left - TAM/SAM/SOM Visual */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square max-w-lg mx-auto"
            >
              {/* Concentric circles */}
              {marketData.map((item, i) => {
                const size = 100 - i * 30
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.15 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 flex items-center justify-center"
                    style={{
                      width: `${size}%`,
                      height: `${size}%`,
                      borderColor: i === 0 ? "hsl(var(--border))" : i === 1 ? "hsl(var(--primary) / 0.3)" : "hsl(var(--primary))",
                      backgroundColor: i === 2 ? "hsl(var(--primary) / 0.1)" : "transparent",
                    }}
                  >
                    {i === marketData.length - 1 && (
                      <div className="text-center p-4">
                        <div className="text-4xl lg:text-5xl font-serif font-medium text-primary">
                          {item.value}
                        </div>
                        <div className="text-sm font-semibold text-foreground mt-1">
                          {item.label}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )
              })}

              {/* Labels on circles */}
              {marketData.slice(0, 2).map((item, i) => (
                <motion.div
                  key={`label-${item.label}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="absolute"
                  style={{
                    top: i === 0 ? "5%" : "20%",
                    right: i === 0 ? "10%" : "5%",
                  }}
                >
                  <div className="text-right">
                    <div className="text-2xl font-serif font-medium text-foreground">
                      {item.value}
                    </div>
                    <div className="text-sm font-medium text-muted-foreground">
                      {item.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right - Market details */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {marketData.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-5 bg-card border border-border rounded-sm"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl font-serif font-medium text-primary">
                      {item.value}
                    </span>
                    <span className="text-sm font-semibold text-foreground uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Market trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 grid sm:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden"
        >
          {trends.map((item, i) => (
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
        </motion.div>
      </div>
    </section>
  )
}
