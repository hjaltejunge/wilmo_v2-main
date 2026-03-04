"use client"

import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calculator, Users, TrendingDown, Zap, ArrowRight, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCurrency, formatPrice, type Currency } from "@/components/pricing/currency-context"

// Format price with decimals for small values (used for per-unit costs)
function formatPriceWithDecimals(priceEUR: number, currency: Currency): string {
  const converted = priceEUR * currency.rate
  // Use 2 decimal places for values under 10, otherwise round
  const formatted = converted < 10
    ? converted.toLocaleString(currency.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : Math.round(converted).toLocaleString(currency.locale)

  if (currency.code === "USD") {
    return `${currency.symbol}${formatted}`
  } else if (currency.code === "EUR") {
    return `€${formatted}`
  } else {
    return `${formatted} ${currency.symbol}`
  }
}

const AUTOMATION_RATE = 0.8 // 80% automation
const TICKETS_PER_EMPLOYEE = 1000 // 1k tickets per employee
const DEFAULT_SALARY_EUR = 25000 / 7.46 // ~3,351 EUR per support person per month

// Competitor pricing structures
// All costs normalized to EUR for internal calculations
const competitors = [
  {
    id: "herodesk",
    name: "Herodesk",
    lineItems: [
      { label: "License", perAgent: true, amount: 298, currency: "DKK", description: "per user" },
      { label: "AI resolutions", perTicket: true, amount: 1.9, currency: "DKK", description: "per ticket (up to 2,500)" },
    ],
    // 298 DKK/user + 1.9 DKK × 1000 tickets = 2,198 DKK
    costPerEmployeeEUR: 2198 / 7.46, // ~295 EUR
  },
  {
    id: "zendesk",
    name: "Zendesk",
    lineItems: [
      { label: "Suite Enterprise", perAgent: true, amount: 219, currency: "USD", description: "per agent" },
      { label: "Add-on", perAgent: true, amount: 50, currency: "USD", description: "per agent/month" },
      { label: "Resolutions", perTicket: true, amount: 2, currency: "USD", description: "per ticket" },
    ],
    // 219 USD/agent + 50 USD/agent + 2 USD × 1000 tickets = 2,269 USD
    costPerEmployeeEUR: 2269 / 1.08, // ~2,101 EUR
  },
  {
    id: "gorgias",
    name: "Gorgias",
    lineItems: [
      { label: "Plan", perAgent: true, amount: 1360, currency: "USD", description: "per 1k AI messages" },
    ],
    // 1,360 USD per employee (each plan covers 1k AI messages = 1k tickets)
    costPerEmployeeEUR: 1360 / 1.08, // ~1,259 EUR
  },
  {
    id: "dixa",
    name: "Dixa",
    lineItems: [
      { label: "License", perAgent: true, amount: 215, currency: "EUR", description: "per agent" },
      { label: "Copilot", perAgent: true, amount: 47, currency: "EUR", description: "per agent" },
      { label: "Conversations", perTicket: true, amount: 0.4, currency: "EUR", description: "per ticket" },
    ],
    // 215 EUR/agent + 47 EUR/agent + 0.4 EUR × 1000 conversations = 662 EUR
    costPerEmployeeEUR: 662,
  },
]

type LineItem = {
  label: string
  perAgent?: boolean
  perTicket?: boolean
  amount: number
  currency: string
  description: string
}

type Competitor = {
  id: string
  name: string
  lineItems: LineItem[]
  costPerEmployeeEUR: number
}

const pricingTiers = [
  { name: "Basic", price: 1000, maxTickets: 1000 },
  { name: "Pro", price: 3000, maxTickets: 5000 },
  { name: "Advanced", price: 5000, maxTickets: 10000 },
  { name: "Enterprise", price: 10000, maxTickets: 25000 },
]

function getTierForTickets(tickets: number) {
  for (const tier of pricingTiers) {
    if (tickets <= tier.maxTickets) {
      return tier
    }
  }
  return pricingTiers[pricingTiers.length - 1]
}

export function ROICalculator() {
  const { selectedCurrency } = useCurrency()
  const [supportPeople, setSupportPeople] = useState<string>("")
  const defaultSalary = Math.round(DEFAULT_SALARY_EUR * selectedCurrency.rate)
  const [salaryInput, setSalaryInput] = useState<string>(defaultSalary.toString())
  const [selectedCompetitor, setSelectedCompetitor] = useState<string>("")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isCurrentExpanded, setIsCurrentExpanded] = useState(false)
  const [isWilmoExpanded, setIsWilmoExpanded] = useState(false)

  // Reset salary to default when currency changes
  useEffect(() => {
    setSalaryInput(defaultSalary.toString())
  }, [defaultSalary])

  const calculations = useMemo(() => {
    const peopleCount = parseInt(supportPeople) || 0
    const competitor = competitors.find((c) => c.id === selectedCompetitor) as Competitor | undefined

    if (peopleCount <= 0 || !competitor) {
      return null
    }

    // Calculate tickets based on employees
    const ticketCount = peopleCount * TICKETS_PER_EMPLOYEE

    // Current competitor cost (in EUR)
    const currentCostEUR = peopleCount * competitor.costPerEmployeeEUR

    // Wilmo tier and cost
    const tier = getTierForTickets(ticketCount)
    const wilmoCostEUR = tier.price

    // Team reduction with Wilmo (80% automation)
    const peopleNeededWithWilmo = Math.ceil(peopleCount * (1 - AUTOMATION_RATE))
    const peopleSaved = peopleCount - peopleNeededWithWilmo

    // Salary savings (convert from selected currency to EUR)
    const salaryPerEmployeeEUR = (parseInt(salaryInput) || defaultSalary) / selectedCurrency.rate
    const salarySavingsEUR = peopleSaved * salaryPerEmployeeEUR

    // Total savings = salary savings + competitor cost savings - Wilmo cost
    const totalSavingsEUR = salarySavingsEUR + currentCostEUR - wilmoCostEUR
    const annualSavingsEUR = totalSavingsEUR * 12

    // Current total cost (software + all staff)
    const currentTotalCostEUR = currentCostEUR + (peopleCount * salaryPerEmployeeEUR)
    // New total cost with Wilmo (Wilmo plan + reduced staff)
    const newTotalCostEUR = wilmoCostEUR + (peopleNeededWithWilmo * salaryPerEmployeeEUR)

    // Calculate detailed line items for current software
    // Store unit prices in EUR for later formatting with selected currency
    const currentLineItems = competitor.lineItems.map((item) => {
      let quantity: number
      let totalInOriginalCurrency: number
      let unitPriceEUR: number

      // Convert unit price to EUR
      if (item.currency === "EUR") {
        unitPriceEUR = item.amount
      } else if (item.currency === "USD") {
        unitPriceEUR = item.amount / 1.08
      } else if (item.currency === "DKK") {
        unitPriceEUR = item.amount / 7.46
      } else {
        unitPriceEUR = item.amount
      }

      if (item.perAgent) {
        quantity = peopleCount
        totalInOriginalCurrency = item.amount * peopleCount
      } else if (item.perTicket) {
        quantity = ticketCount
        totalInOriginalCurrency = item.amount * ticketCount
      } else {
        quantity = 1
        totalInOriginalCurrency = item.amount
      }

      // Convert total to EUR
      let totalEUR: number
      if (item.currency === "EUR") {
        totalEUR = totalInOriginalCurrency
      } else if (item.currency === "USD") {
        totalEUR = totalInOriginalCurrency / 1.08
      } else if (item.currency === "DKK") {
        totalEUR = totalInOriginalCurrency / 7.46
      } else {
        totalEUR = totalInOriginalCurrency
      }

      return {
        label: item.label,
        description: item.description,
        unitPriceEUR,
        quantity,
        quantityLabel: item.perAgent ? "agents" : item.perTicket ? "tickets" : null,
        totalEUR,
      }
    })

    // Add staff cost as a line item for current setup
    const currentStaffCostEUR = peopleCount * salaryPerEmployeeEUR
    currentLineItems.push({
      label: "Staff costs",
      description: `${peopleCount} employees`,
      unitPriceEUR: salaryPerEmployeeEUR,
      quantity: peopleCount,
      quantityLabel: "people" as const,
      totalEUR: currentStaffCostEUR,
    })

    // Wilmo line items
    const wilmoLineItems = [
      {
        label: `Wilmo ${tier.name}`,
        description: `up to ${tier.maxTickets.toLocaleString()} tickets`,
        unitPriceEUR: wilmoCostEUR,
        quantity: 1,
        quantityLabel: null as string | null,
        totalEUR: wilmoCostEUR,
      },
      {
        label: "Staff costs",
        description: `${peopleNeededWithWilmo} employees (reduced from ${peopleCount})`,
        unitPriceEUR: salaryPerEmployeeEUR,
        quantity: peopleNeededWithWilmo,
        quantityLabel: "people" as const,
        totalEUR: peopleNeededWithWilmo * salaryPerEmployeeEUR,
      },
    ]

    return {
      tier,
      ticketCount,
      peopleCount,
      competitor,
      currentCostEUR,
      wilmoCostEUR,
      peopleNeededWithWilmo,
      peopleSaved,
      salarySavingsEUR,
      totalSavingsEUR,
      annualSavingsEUR,
      automationPercent: AUTOMATION_RATE * 100,
      currentTotalCostEUR,
      newTotalCostEUR,
      currentLineItems,
      wilmoLineItems,
    }
  }, [supportPeople, salaryInput, defaultSalary, selectedCurrency.rate, selectedCompetitor])

  const selectedCompetitorName = competitors.find((c) => c.id === selectedCompetitor)?.name

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">ROI Calculator</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
            Calculate your savings with Wilmo
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            See how much you can save by switching to Wilmo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="rounded-sm border border-border bg-card">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Input Section */}
              <div className="p-8 lg:p-10 border-b md:border-b-0 md:border-r border-border">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center">
                    <Calculator className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Your current setup</h3>
                    <p className="text-sm text-muted-foreground">Enter your support metrics</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="people" className="text-sm font-medium">
                      Support team size
                    </Label>
                    <Input
                      id="people"
                      type="number"
                      placeholder="e.g. 10"
                      value={supportPeople}
                      onChange={(e) => setSupportPeople(e.target.value)}
                      className="mt-2 rounded-sm h-12 text-lg"
                      min="1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      We assume each employee handles ~1,000 tickets/month
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="salary" className="text-sm font-medium">
                      Avg. salary per employee ({selectedCurrency.code}/month)
                    </Label>
                    <Input
                      id="salary"
                      type="number"
                      placeholder={`e.g. ${defaultSalary.toLocaleString()}`}
                      value={salaryInput}
                      onChange={(e) => setSalaryInput(e.target.value)}
                      className="mt-2 rounded-sm h-12 text-lg"
                      min="1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Monthly cost per support employee
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Current software</Label>
                    <div className="relative mt-2">
                      <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="w-full flex items-center justify-between px-4 h-12 rounded-sm border border-input bg-background hover:bg-muted transition-colors text-left"
                      >
                        <span className={selectedCompetitorName ? "text-foreground" : "text-muted-foreground"}>
                          {selectedCompetitorName || "Select your current software"}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-muted-foreground transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {isDropdownOpen && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
                          <div className="absolute left-0 right-0 mt-1 rounded-sm border border-border bg-card shadow-lg z-20">
                            {competitors.map((competitor) => (
                              <button
                                key={competitor.id}
                                onClick={() => {
                                  setSelectedCompetitor(competitor.id)
                                  setIsDropdownOpen(false)
                                }}
                                className={`w-full px-4 py-3 text-left text-sm hover:bg-muted transition-colors ${
                                  selectedCompetitor === competitor.id ? "bg-primary/5 text-primary" : ""
                                }`}
                              >
                                {competitor.name}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div className="p-8 lg:p-10 bg-gradient-to-br from-primary/5 to-primary/10 relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative">
                  <AnimatePresence mode="wait">
                    {calculations ? (
                      <motion.div
                        key="results"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-2 mb-4">
                          <Zap className="w-5 h-5 text-primary" />
                          <span className="text-lg font-semibold text-foreground">With Wilmo</span>
                        </div>

                        {/* Cost breakdown card */}
                        <div className="bg-white/60 dark:bg-black/20 rounded-sm p-6 border border-primary/20">
                          <div className="space-y-3">
                            {/* Current software + staff - expandable */}
                            <div>
                              <button
                                onClick={() => setIsCurrentExpanded(!isCurrentExpanded)}
                                className="w-full flex items-center justify-between text-sm hover:bg-black/5 dark:hover:bg-white/5 py-1 rounded transition-colors"
                              >
                                <span className="flex items-center gap-2 text-muted-foreground">
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform ${isCurrentExpanded ? "rotate-180" : ""}`}
                                  />
                                  Current software + staff
                                </span>
                                <span className="text-foreground line-through">
                                  {formatPrice(calculations.currentTotalCostEUR, selectedCurrency)}
                                </span>
                              </button>
                              <AnimatePresence>
                                {isCurrentExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pt-2 space-y-2 border-l-2 border-muted ml-3 pl-3">
                                      {calculations.currentLineItems.map((item, index) => (
                                        <div key={index} className="text-xs">
                                          <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">{item.label}</span>
                                            <span className="text-foreground">
                                              {formatPrice(item.totalEUR, selectedCurrency)}
                                            </span>
                                          </div>
                                          <div className="text-muted-foreground/70 text-[10px]">
                                            {item.quantityLabel
                                              ? `${formatPriceWithDecimals(item.unitPriceEUR, selectedCurrency)} × ${item.quantity.toLocaleString()} ${item.quantityLabel}`
                                              : `${formatPriceWithDecimals(item.unitPriceEUR, selectedCurrency)}/month`}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>

                            {/* Wilmo + staff - expandable */}
                            <div>
                              <button
                                onClick={() => setIsWilmoExpanded(!isWilmoExpanded)}
                                className="w-full flex items-center justify-between text-sm hover:bg-black/5 dark:hover:bg-white/5 py-1 rounded transition-colors"
                              >
                                <span className="flex items-center gap-2 text-muted-foreground">
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform ${isWilmoExpanded ? "rotate-180" : ""}`}
                                  />
                                  Wilmo {calculations.tier.name} + staff
                                </span>
                                <span className="text-foreground">
                                  -{formatPrice(calculations.newTotalCostEUR, selectedCurrency)}
                                </span>
                              </button>
                              <AnimatePresence>
                                {isWilmoExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pt-2 space-y-2 border-l-2 border-primary/30 ml-3 pl-3">
                                      {calculations.wilmoLineItems.map((item, index) => (
                                        <div key={index} className="text-xs">
                                          <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">{item.label}</span>
                                            <span className="text-foreground">
                                              {formatPrice(item.totalEUR, selectedCurrency)}
                                            </span>
                                          </div>
                                          <div className="text-muted-foreground/70 text-[10px]">
                                            {item.quantityLabel
                                              ? `${formatPriceWithDecimals(item.unitPriceEUR, selectedCurrency)} × ${item.quantity.toLocaleString()} ${item.quantityLabel}`
                                              : `${formatPriceWithDecimals(item.unitPriceEUR, selectedCurrency)}/month`}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>

                            <div className="border-t border-border pt-3 mt-3">
                              <div className="flex items-center justify-between">
                                <span className="font-medium text-foreground">Your monthly savings</span>
                                <span className="text-2xl font-bold text-primary">
                                  {formatPrice(calculations.totalSavingsEUR, selectedCurrency)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Stats grid */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-white/40 dark:bg-black/10 rounded-sm p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <TrendingDown className="w-4 h-4 text-primary" />
                              <span className="text-xs text-muted-foreground uppercase tracking-wide">Automation</span>
                            </div>
                            <p className="text-2xl font-bold text-primary">{calculations.automationPercent}%</p>
                            <p className="text-xs text-muted-foreground mt-1">tickets automated</p>
                          </div>

                          <div className="bg-white/40 dark:bg-black/10 rounded-sm p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Users className="w-4 h-4 text-primary" />
                              <span className="text-xs text-muted-foreground uppercase tracking-wide">Team</span>
                            </div>
                            <p className="text-2xl font-bold text-foreground">
                              {calculations.peopleNeededWithWilmo}
                              <span className="text-lg font-normal text-muted-foreground">
                                {" "}
                                / {calculations.peopleCount}
                              </span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              save {calculations.peopleSaved} {calculations.peopleSaved === 1 ? "position" : "positions"}
                            </p>
                          </div>
                        </div>

                        {calculations.ticketCount > 25000 && (
                          <p className="text-sm text-muted-foreground text-center pt-2">
                            For 25,000+ tickets, contact us for custom pricing.
                          </p>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full flex flex-col items-center justify-center text-center py-8"
                      >
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                          <Zap className="w-8 h-8 text-primary/60" />
                        </div>
                        <h3 className="text-lg font-medium text-foreground mb-2">See your potential savings</h3>
                        <p className="text-muted-foreground text-sm max-w-[240px]">
                          Enter your team size and current software to calculate how much Wilmo can save you.
                        </p>
                        <div className="flex items-center gap-2 mt-6 text-primary">
                          <ArrowRight className="w-4 h-4 rotate-180 md:rotate-0 md:-scale-x-100" />
                          <span className="text-sm font-medium">Fill in your details</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
