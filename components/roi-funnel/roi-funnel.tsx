"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CalculatorStep } from "./calculator-step"
import { CurrentCostsStep } from "./current-costs-step"
import { WilmoCostsStep } from "./wilmo-costs-step"
import { SavingsStep } from "./savings-step"
import { 
  FunnelStep, 
  CalculatorData, 
  Calculations, 
  calculateROI,
  DEFAULT_SALARY_EUR,
  Currency,
  currencies
} from "./types"
import { getVariant, type FunnelVariant } from "./variants"
import { getHubSpotCookie, identifyHubSpotContact } from "@/lib/hubspot"

interface ROIFunnelProps {
  initialStep?: FunnelStep
  variantId?: string
}

export function ROIFunnel({ initialStep = "calculator", variantId = "a" }: ROIFunnelProps) {
  const [currentStep, setCurrentStep] = useState<FunnelStep>(initialStep)
  const [userData, setUserData] = useState<CalculatorData | null>(null)
  const [calculations, setCalculations] = useState<Calculations | null>(null)
  const [currency, setCurrency] = useState<Currency>(currencies[0])
  
  const variant: FunnelVariant = getVariant(variantId)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [currentStep])

  const handleCalculatorSubmit = async (data: CalculatorData) => {
    setUserData(data)
    setCurrency(data.currency)
    
    const salaryInEUR = data.salary / data.currency.rate
    
    const calcs = calculateROI(
      data.supportPeople,
      salaryInEUR || DEFAULT_SALARY_EUR,
      data.selectedCompetitor
    )
    
    if (calcs) {
      setCalculations(calcs)
      
      try {
        const nameParts = data.name.trim().split(" ")
        const firstName = nameParts[0] || data.name
        const lastName = nameParts.slice(1).join(" ") || ""
        
        identifyHubSpotContact({
          email: data.email,
          firstname: firstName,
          lastname: lastName,
          company: data.company,
        })
        
        const hutk = getHubSpotCookie()
        await fetch("/api/forms/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: data.email,
            website: data.company,
            tickets_per_month: data.supportPeople * 1000,
            source: "ROI Calculator Funnel",
            context: {
              hutk,
              pageUri: typeof window !== "undefined" ? window.location.href : undefined,
              pageName: "ROI Calculator",
            },
          }),
        })
      } catch (error) {
        console.error("Failed to submit lead:", error)
      }
      
      setCurrentStep("current-costs")
    }
  }

  const handleCurrentCostsNext = () => {
    setCurrentStep("wilmo-costs")
  }

  const handleWilmoCostsNext = () => {
    setCurrentStep("savings")
  }

  return (
    <div className="min-h-screen">
      {/* Progress indicator */}
      {currentStep !== "calculator" && (
        <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-muted">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{
              width: currentStep === "current-costs" ? "33%" :
                     currentStep === "wilmo-costs" ? "66%" :
                     currentStep === "savings" ? "100%" : "0%"
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        {currentStep === "calculator" && (
          <motion.div
            key="calculator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CalculatorStep onNext={handleCalculatorSubmit} variant={variant} />
          </motion.div>
        )}

        {currentStep === "current-costs" && calculations && (
          <motion.div
            key="current-costs"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <CurrentCostsStep 
              calculations={calculations}
              currency={currency}
              onNext={handleCurrentCostsNext}
              variant={variant}
            />
          </motion.div>
        )}

        {currentStep === "wilmo-costs" && calculations && (
          <motion.div
            key="wilmo-costs"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <WilmoCostsStep 
              calculations={calculations}
              currency={currency}
              onNext={handleWilmoCostsNext}
              variant={variant}
            />
          </motion.div>
        )}

        {currentStep === "savings" && calculations && userData && (
          <motion.div
            key="savings"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <SavingsStep 
              calculations={calculations}
              userData={userData}
              currency={currency}
              variant={variant}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
