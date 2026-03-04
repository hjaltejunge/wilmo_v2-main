"use client"

import { motion } from "framer-motion"
import { Wallet, TrendingDown, Clock, Rocket, ArrowRight } from "lucide-react"

const fundraisingRounds = [
  {
    round: "Pre-seed",
    amount: "1M DKK",
    valuation: "13M DKK",
    timing: "Nov 2025",
    status: "closed",
    note: "10x oversubscribed",
  },
  {
    round: "Bridge",
    amount: "1M DKK",
    valuation: "50M DKK",
    timing: "Feb 2026",
    status: "upcoming",
    note: "Enables Magnus hire",
  },
  {
    round: "Seed",
    amount: "15M DKK",
    valuation: "100M DKK",
    timing: "April 2026",
    status: "planned",
    note: null,
  },
]

export function Q1FinancialSlide() {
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
            Financial Status
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Runway & <span className="text-primary">fundraising</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Current Position */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Current Position
            </h3>
            
            <div className="grid grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-6 bg-card text-center"
              >
                <Wallet className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-2xl font-serif font-medium text-foreground">600K</div>
                <div className="text-xs text-muted-foreground mt-1">DKK in bank</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="p-6 bg-card text-center border-x border-border"
              >
                <TrendingDown className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                <div className="text-2xl font-serif font-medium text-foreground">150K</div>
                <div className="text-xs text-muted-foreground mt-1">DKK/month burn</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="p-6 bg-card text-center"
              >
                <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-2xl font-serif font-medium text-primary">4</div>
                <div className="text-xs text-muted-foreground mt-1">months runway</div>
              </motion.div>
            </div>

            {/* Safety note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-6 p-5 bg-primary/5 border border-primary/20 rounded-sm"
            >
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">First round was 10x oversubscribed</span> — strong investor demand for our stock.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Plus 2M DKK personal safety net. We&apos;re well positioned.
              </p>
            </motion.div>
          </div>

          {/* Right - Fundraising Plan */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Fundraising Roadmap
            </h3>
            
            <div className="space-y-4">
              {fundraisingRounds.map((round, i) => (
                <motion.div
                  key={round.round}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + 0.1 * i }}
                  className={`p-5 bg-card border rounded-sm ${
                    round.status === "closed" 
                      ? "border-border" 
                      : round.status === "upcoming"
                      ? "border-primary"
                      : "border-dashed border-border"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-sm flex items-center justify-center ${
                        round.status === "closed"
                          ? "bg-muted"
                          : round.status === "upcoming"
                          ? "bg-primary/10"
                          : "bg-muted/50"
                      }`}>
                        <Rocket className={`w-5 h-5 ${
                          round.status === "upcoming" ? "text-primary" : "text-muted-foreground"
                        }`} />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{round.round}</div>
                        <div className="text-sm text-muted-foreground">{round.timing}</div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-medium text-foreground">{round.amount}</div>
                      <div className="text-sm text-muted-foreground">@ {round.valuation}</div>
                    </div>
                  </div>
                  
                  {round.note && (
                    <div className={`mt-3 text-xs ${
                      round.status === "upcoming" ? "text-primary" : "text-muted-foreground"
                    }`}>
                      {round.status === "closed" ? "✓" : "→"} {round.note}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Valuation growth */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 p-5 bg-card border border-border rounded-sm"
            >
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Nov 2025</div>
                  <div className="text-lg font-serif font-medium text-muted-foreground">13M</div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Feb 2026</div>
                  <div className="text-lg font-serif font-medium text-foreground">50M</div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Apr 2026</div>
                  <div className="text-lg font-serif font-medium text-primary">100M</div>
                </div>
              </div>
              <div className="text-center mt-3 text-sm text-primary font-medium">
                7.7x valuation growth in 6 months
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
