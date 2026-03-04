"use client"

import { motion } from "framer-motion"
import { 
  Zap, 
  Users, 
  Bot, 
  CheckCircle, 
  ArrowRight,
  Clock,
  Smile,
  DollarSign,
  Globe,
  Inbox,
  TrendingUp,
  Sparkles,
  Shield,
  MessageSquare,
  Languages,
  RefreshCw,
  Handshake
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calculations, Currency, formatCurrency } from "./types"
import type { FunnelVariant } from "./variants"

interface WilmoCostsStepProps {
  calculations: Calculations
  currency: Currency
  onNext: () => void
  variant: FunnelVariant
}

const kpiIcons: Record<string, React.ElementType> = {
  clock: Clock,
  check: CheckCircle,
  smile: Smile,
  dollar: DollarSign,
  globe: Globe,
  inbox: Inbox,
}

const cxIcons = [
  Zap,
  Shield,
  Languages,
  TrendingUp,
  Handshake,
  RefreshCw,
]

export function WilmoCostsStep({ calculations, currency, onNext, variant }: WilmoCostsStepProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-primary/5">
      <div className="flex-1 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-sm mb-4">
              <Zap className="w-4 h-4" />
              {variant.page3.stepLabel}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground">
              {variant.page3.headline} <span className="text-primary">{variant.page3.headlineHighlight}</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {variant.page3.subheadline}
            </p>
          </motion.div>

          {/* Main Cost Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border rounded-sm overflow-hidden mb-8"
          >
            {/* Total Header */}
            <div className="p-8 bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    New Monthly Cost
                  </p>
                  <p className="mt-2 text-5xl lg:text-6xl font-bold text-primary">
                    {formatCurrency(calculations.newTotalCostEUR, currency)}
                  </p>
                  <p className="mt-2 text-muted-foreground">
                    That&apos;s <span className="font-semibold text-foreground">{formatCurrency(calculations.newTotalCostEUR * 12, currency)}</span> per year
                  </p>
                </div>
                <div className="hidden sm:flex items-center justify-center w-24 h-24 rounded-full bg-primary/10">
                  <Zap className="w-12 h-12 text-primary" />
                </div>
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="p-8">
              <h3 className="text-lg font-semibold text-foreground mb-6">
                Cost breakdown
              </h3>

              <div className="space-y-4">
                {/* Wilmo Platform */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="border border-primary/20 bg-primary/5 rounded-sm overflow-hidden"
                >
                  <div className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-sm bg-primary/20 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">Wilmo {calculations.tier.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Up to {calculations.tier.maxTickets.toLocaleString()} tickets/month • All channels included
                      </p>
                    </div>
                    <p className="text-xl font-bold text-primary">
                      {formatCurrency(calculations.wilmoCostEUR, currency)}
                    </p>
                  </div>
                  
                  <div className="px-4 pb-4">
                    <div className="flex flex-wrap gap-2">
                      {[
                        "AI-powered responses",
                        "24/7 availability",
                        "All channels",
                        "Full integrations",
                        "Unlimited agents",
                      ].map((feature, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-sm"
                        >
                          <CheckCircle className="w-3 h-3" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Reduced Staff Costs */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                  className="border border-border rounded-sm overflow-hidden"
                >
                  <div className="p-4 bg-muted/50 border-b border-border flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">Optimized Staff Costs</p>
                      <p className="text-sm text-muted-foreground">
                        {calculations.peopleNeededWithWilmo} employees (down from {calculations.peopleCount})
                      </p>
                    </div>
                    <p className="text-lg font-bold text-foreground">
                      {formatCurrency(calculations.peopleNeededWithWilmo * calculations.salaryPerEmployeeEUR, currency)}
                    </p>
                  </div>
                  
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground">Monthly salaries</p>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(calculations.salaryPerEmployeeEUR, currency)} × {calculations.peopleNeededWithWilmo} employees
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold text-foreground">
                      {formatCurrency(calculations.peopleNeededWithWilmo * calculations.salaryPerEmployeeEUR, currency)}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Contract Binding Offer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-2 border-primary/30 rounded-sm p-6 mb-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-sm bg-primary/20 flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {variant.page3.contractOfferTitle}
                </h3>
                <p className="text-muted-foreground">
                  {variant.page3.contractOfferText}
                </p>
                <div className="mt-4 flex items-center gap-2 text-primary font-medium">
                  <CheckCircle className="w-5 h-5" />
                  <span>Risk-free migration guarantee</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* KPI Improvements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-card border border-primary/30 rounded-sm overflow-hidden mb-8"
          >
            <div className="p-6 bg-primary/5 border-b border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Your KPIs with Wilmo</h3>
                  <p className="text-sm text-muted-foreground">
                    See how your metrics transform
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {calculations.kpis.map((kpi, index) => {
                  const IconComponent = kpiIcons[kpi.icon] || Clock
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.05 }}
                      className="border border-border rounded-sm p-4 bg-gradient-to-br from-primary/5 to-transparent"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <IconComponent className="w-4 h-4 text-primary" />
                        <span className="font-medium text-foreground text-sm">{kpi.name}</span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Currently</span>
                          <span className="text-sm text-muted-foreground line-through">{kpi.currentValue}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">With Wilmo</span>
                          <div className="flex items-center gap-1.5">
                            <CheckCircle className="w-3 h-3 text-primary" />
                            <span className="text-sm font-semibold text-primary">{kpi.withWilmo}</span>
                          </div>
                        </div>
                        <div className="pt-2 border-t border-border">
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-sm">
                            {kpi.improvement}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* CX Improvements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card border border-border rounded-sm overflow-hidden mb-8"
          >
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Transform Your Customer Experience</h3>
                  <p className="text-sm text-muted-foreground">
                    Beyond cost savings — deliver exceptional support
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {calculations.cxImprovements.map((improvement, index) => {
                  const IconComponent = cxIcons[index] || MessageSquare
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.55 + index * 0.05 }}
                      className="p-4 border border-border rounded-sm hover:border-primary/30 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center mb-3">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-1">{improvement.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{improvement.description}</p>
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-sm">
                        {improvement.impact}
                      </span>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <Button size="lg" onClick={onNext} className="min-w-[240px]">
              See your total savings
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
