"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Calculator, 
  ChevronDown, 
  ArrowRight,
  Sparkles
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { 
  CalculatorData, 
  competitors, 
  DEFAULT_SALARY_EUR,
  currencies,
  Currency
} from "./types"
import type { FunnelVariant } from "./variants"

interface CalculatorStepProps {
  onNext: (data: CalculatorData) => void
  variant: FunnelVariant
}

export function CalculatorStep({ onNext, variant }: CalculatorStepProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [supportPeople, setSupportPeople] = useState("")
  const [salary, setSalary] = useState(Math.round(DEFAULT_SALARY_EUR).toString())
  const [selectedCompetitor, setSelectedCompetitor] = useState("")
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[0])
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false)
  const [emailTouched, setEmailTouched] = useState(false)

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const isFormComplete = 
    name.trim() !== "" &&
    email.trim() !== "" &&
    isValidEmail(email) &&
    company.trim() !== "" &&
    supportPeople !== "" &&
    parseInt(supportPeople) > 0 &&
    selectedCompetitor !== ""

  const selectedCompetitorName = competitors.find(c => c.id === selectedCompetitor)?.name

  const handleSubmit = () => {
    if (!isFormComplete) return
    
    onNext({
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      supportPeople: parseInt(supportPeople),
      salary: parseFloat(salary) || Math.round(DEFAULT_SALARY_EUR),
      selectedCompetitor,
      currency: selectedCurrency
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-sm mb-6">
              <Calculator className="w-4 h-4" />
              Free ROI Calculator
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground">
              {variant.page1.headline} <span className="text-primary">{variant.page1.headlineHighlight}</span>
            </h1>

            <p className="mt-6 text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {variant.page1.subheadline}
            </p>
          </motion.div>

          {/* Benefit Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {variant.page1.benefitPills.map((pill, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {pill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-card border border-border rounded-sm overflow-hidden">
              {/* Header */}
              <div className="p-6 lg:p-8 border-b border-border bg-gradient-to-br from-primary/5 to-transparent">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center">
                      <Calculator className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-foreground">Calculate Your Savings</h2>
                      <p className="text-sm text-muted-foreground">Fill in your details to see results</p>
                    </div>
                  </div>
                  
                  {/* Currency Selector */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                      className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-border rounded-sm hover:bg-muted/50 transition-colors"
                    >
                      <span>{selectedCurrency.code}</span>
                      <ChevronDown className={cn(
                        "w-4 h-4 text-muted-foreground transition-transform",
                        isCurrencyDropdownOpen && "rotate-180"
                      )} />
                    </button>
                    
                    {isCurrencyDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsCurrencyDropdownOpen(false)} />
                        <div className="absolute right-0 mt-1 w-40 rounded-sm border border-border bg-card shadow-lg z-20">
                          {currencies.map((currency) => (
                            <button
                              key={currency.code}
                              type="button"
                              onClick={() => {
                                setSelectedCurrency(currency)
                                setIsCurrencyDropdownOpen(false)
                                const newSalary = Math.round(DEFAULT_SALARY_EUR * currency.rate)
                                setSalary(newSalary.toString())
                              }}
                              className={cn(
                                "w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors flex items-center justify-between",
                                selectedCurrency.code === currency.code && "bg-primary/5 text-primary"
                              )}
                            >
                              <span>{currency.name}</span>
                              <span className="text-muted-foreground">{currency.symbol}</span>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 lg:p-8 space-y-6">
                {/* Contact Info Section */}
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-4">Your information</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium">
                        Full name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Smith"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 rounded-sm"
                      />
                    </div>

                    <div>
                      <Label htmlFor="company" className="text-sm font-medium">
                        Company name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        placeholder="Acme Inc"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="mt-1.5 rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Work email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setEmailTouched(true)}
                      className={cn(
                        "mt-1.5 rounded-sm",
                        emailTouched && email && !isValidEmail(email) && "border-destructive focus-visible:ring-destructive/50"
                      )}
                    />
                    {emailTouched && email && !isValidEmail(email) && (
                      <p className="mt-1 text-xs text-destructive">Please enter a valid email address</p>
                    )}
                  </div>
                </div>

                {/* Support Metrics Section */}
                <div className="border-t border-border pt-6">
                  <p className="text-sm font-medium text-muted-foreground mb-4">Support metrics</p>
                  
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="people" className="text-sm font-medium">
                          Support team size <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="people"
                          type="number"
                          placeholder="e.g. 10"
                          value={supportPeople}
                          onChange={(e) => setSupportPeople(e.target.value)}
                          className="mt-1.5 rounded-sm"
                          min="1"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Number of full-time support employees
                        </p>
                      </div>

                      <div>
                        <Label htmlFor="salary" className="text-sm font-medium">
                          Avg. monthly salary ({selectedCurrency.code})
                        </Label>
                        <Input
                          id="salary"
                          type="number"
                          placeholder={`e.g. ${Math.round(DEFAULT_SALARY_EUR * selectedCurrency.rate).toLocaleString()}`}
                          value={salary}
                          onChange={(e) => setSalary(e.target.value)}
                          className="mt-1.5 rounded-sm"
                          min="1"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Cost per support employee per month
                        </p>
                      </div>
                    </div>

                    <div className="relative z-30">
                      <Label className="text-sm font-medium">
                        Current software <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative mt-1.5">
                        <button
                          type="button"
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                          className="w-full flex items-center justify-between px-4 h-10 rounded-sm border border-input bg-background hover:bg-muted/50 transition-colors text-left"
                        >
                          <span className={selectedCompetitorName ? "text-foreground" : "text-muted-foreground"}>
                            {selectedCompetitorName || "Select your current software"}
                          </span>
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-muted-foreground transition-transform",
                              isDropdownOpen && "rotate-180"
                            )}
                          />
                        </button>

                        {isDropdownOpen && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />
                            <div className="absolute left-0 right-0 bottom-full mb-1 rounded-sm border border-border bg-card shadow-lg z-50">
                              {competitors.map((competitor) => (
                                <button
                                  key={competitor.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedCompetitor(competitor.id)
                                    setIsDropdownOpen(false)
                                  }}
                                  className={cn(
                                    "w-full px-4 py-2.5 text-left text-sm hover:bg-muted transition-colors",
                                    selectedCompetitor === competitor.id && "bg-primary/5 text-primary"
                                  )}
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

                <Button
                  size="lg"
                  className="w-full mt-2"
                  onClick={handleSubmit}
                  disabled={!isFormComplete}
                >
                  {variant.page1.ctaText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By submitting, you agree to our Privacy Policy. Your data is secure and never shared.
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  )
}
