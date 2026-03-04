"use client"

import { motion } from "framer-motion"
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Ticket, 
  ArrowRight, 
  AlertTriangle,
  Clock,
  CheckCircle,
  Smile,
  Globe,
  Inbox
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calculations, Currency, formatCurrency } from "./types"
import type { FunnelVariant } from "./variants"

interface CurrentCostsStepProps {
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

export function CurrentCostsStep({ calculations, currency, onNext, variant }: CurrentCostsStepProps) {
  const softwareCost = calculations.currentTotalCostEUR - (calculations.peopleCount * calculations.salaryPerEmployeeEUR)
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-destructive/5">
      <div className="flex-1 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-destructive/10 text-destructive text-sm font-medium rounded-sm mb-4">
              <AlertTriangle className="w-4 h-4" />
              {variant.page2.stepLabel}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground">
              {variant.page2.headline} <span className="text-destructive">{variant.page2.headlineHighlight}</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {variant.page2.subheadline}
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
            <div className="p-8 bg-gradient-to-r from-destructive/10 to-destructive/5 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    Total Monthly Cost
                  </p>
                  <p className="mt-2 text-5xl lg:text-6xl font-bold text-destructive">
                    {formatCurrency(calculations.currentTotalCostEUR, currency)}
                  </p>
                  <p className="mt-2 text-muted-foreground">
                    That&apos;s <span className="font-semibold text-foreground">{formatCurrency(calculations.currentTotalCostEUR * 12, currency)}</span> per year
                  </p>
                </div>
                <div className="hidden sm:flex items-center justify-center w-24 h-24 rounded-full bg-destructive/10">
                  <TrendingUp className="w-12 h-12 text-destructive" />
                </div>
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="p-8">
              <h3 className="text-lg font-semibold text-foreground mb-6">
                Cost breakdown
              </h3>

              <div className="space-y-4">
                {/* Software Costs Section */}
                <div className="border border-border rounded-sm overflow-hidden">
                  <div className="p-4 bg-muted/50 border-b border-border flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-destructive/10 flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-destructive" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{calculations.competitor.name} Software</p>
                      <p className="text-sm text-muted-foreground">Monthly software costs</p>
                    </div>
                    <p className="text-lg font-bold text-foreground">
                      {formatCurrency(softwareCost, currency)}
                    </p>
                  </div>
                  
                  <div className="divide-y divide-border">
                    {calculations.currentLineItems
                      .filter(item => item.label !== "Staff costs")
                      .map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + index * 0.05 }}
                          className="p-4 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <Ticket className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-foreground">{item.label}</p>
                              <p className="text-sm text-muted-foreground">
                                {item.quantityLabel 
                                  ? `${formatCurrency(item.unitPriceEUR, currency)} × ${item.quantity.toLocaleString()} ${item.quantityLabel}`
                                  : item.description
                                }
                              </p>
                            </div>
                          </div>
                          <p className="font-semibold text-foreground">{formatCurrency(item.totalEUR, currency)}</p>
                        </motion.div>
                      ))
                    }
                  </div>
                </div>

                {/* Staff Costs Section */}
                <div className="border border-border rounded-sm overflow-hidden">
                  <div className="p-4 bg-muted/50 border-b border-border flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-destructive/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-destructive" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">Staff Costs</p>
                      <p className="text-sm text-muted-foreground">{calculations.peopleCount} support employees</p>
                    </div>
                    <p className="text-lg font-bold text-foreground">
                      {formatCurrency(calculations.peopleCount * calculations.salaryPerEmployeeEUR, currency)}
                    </p>
                  </div>
                  
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground">Monthly salaries</p>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(calculations.salaryPerEmployeeEUR, currency)} × {calculations.peopleCount} employees
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold text-foreground">
                      {formatCurrency(calculations.peopleCount * calculations.salaryPerEmployeeEUR, currency)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* KPI Analysis Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-sm overflow-hidden mb-8"
          >
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-destructive/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Your current KPIs</h3>
                  <p className="text-sm text-muted-foreground">
                    Based on industry standards for teams using {calculations.competitor.name}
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
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className="border border-destructive/20 bg-destructive/5 rounded-sm p-4"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <IconComponent className="w-4 h-4 text-destructive" />
                        <span className="font-medium text-foreground text-sm">{kpi.name}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Current</span>
                        <span className="text-sm font-semibold text-destructive">{kpi.currentValue}</span>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-sm">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">{variant.page2.warningTitle}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {variant.page2.warningText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Volume Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="p-4 bg-muted/30 rounded-sm mb-8"
          >
            <div className="flex items-center gap-3">
              <Ticket className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">
                  Handling ~{calculations.ticketCount.toLocaleString()} tickets/month
                </p>
                <p className="text-sm text-muted-foreground">
                  Based on ~1,000 tickets per employee
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <Button size="lg" onClick={onNext} className="min-w-[280px]">
              See how Wilmo can improve this
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
