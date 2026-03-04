"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type CurrencyCode = "EUR" | "USD" | "DKK" | "SEK" | "NOK"

export interface Currency {
  code: CurrencyCode
  symbol: string
  name: string
  rate: number // Exchange rate from EUR
  locale: string
}

export const currencies: Currency[] = [
  { code: "EUR", symbol: "€", name: "Euro", rate: 1, locale: "de-DE" },
  { code: "USD", symbol: "$", name: "US Dollar", rate: 1.08, locale: "en-US" },
  { code: "DKK", symbol: "kr", name: "Danish Krone", rate: 7.46, locale: "da-DK" },
  { code: "SEK", symbol: "kr", name: "Swedish Krona", rate: 11.49, locale: "sv-SE" },
  { code: "NOK", symbol: "kr", name: "Norwegian Krone", rate: 11.72, locale: "nb-NO" },
]

export function formatPrice(priceEUR: number, currency: Currency): string {
  const converted = Math.round(priceEUR * currency.rate)
  const formatted = converted.toLocaleString(currency.locale)

  // Position symbol correctly based on currency
  if (currency.code === "USD") {
    return `${currency.symbol}${formatted}`
  } else if (currency.code === "EUR") {
    return `€${formatted}`
  } else {
    // Scandinavian currencies: number followed by symbol
    return `${formatted} ${currency.symbol}`
  }
}

interface CurrencyContextType {
  selectedCurrency: Currency
  setSelectedCurrency: (currency: Currency) => void
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[0])

  return (
    <CurrencyContext.Provider value={{ selectedCurrency, setSelectedCurrency }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyProvider")
  }
  return context
}
