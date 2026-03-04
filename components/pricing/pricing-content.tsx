"use client"

import { CurrencyProvider } from "@/components/pricing/currency-context"
import { PricingCards } from "@/components/features/pricing-cards"
import { ROICalculator } from "@/components/features/roi-calculator"

export function PricingContent() {
  return (
    <CurrencyProvider>
      <PricingCards />
      <ROICalculator />
    </CurrencyProvider>
  )
}
