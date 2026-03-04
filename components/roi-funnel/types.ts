"use client"

export type FunnelStep = 
  | "calculator" 
  | "current-costs" 
  | "wilmo-costs" 
  | "savings"

export type CurrencyCode = "EUR" | "USD" | "DKK" | "SEK" | "NOK" | "GBP"

export interface Currency {
  code: CurrencyCode
  symbol: string
  name: string
  rate: number
  locale: string
}

export const currencies: Currency[] = [
  { code: "EUR", symbol: "€", name: "Euro", rate: 1, locale: "de-DE" },
  { code: "USD", symbol: "$", name: "US Dollar", rate: 1.08, locale: "en-US" },
  { code: "DKK", symbol: "kr", name: "Danish Krone", rate: 7.46, locale: "da-DK" },
  { code: "SEK", symbol: "kr", name: "Swedish Krona", rate: 11.49, locale: "sv-SE" },
  { code: "NOK", symbol: "kr", name: "Norwegian Krone", rate: 11.72, locale: "nb-NO" },
  { code: "GBP", symbol: "£", name: "British Pound", rate: 0.86, locale: "en-GB" },
]

export function formatCurrency(amountEUR: number, currency: Currency): string {
  const converted = Math.round(amountEUR * currency.rate)
  const formatted = converted.toLocaleString(currency.locale)
  
  if (currency.code === "USD" || currency.code === "GBP") {
    return `${currency.symbol}${formatted}`
  } else if (currency.code === "EUR") {
    return `€${formatted}`
  } else {
    return `${formatted} ${currency.symbol}`
  }
}

export interface LeadData {
  name: string
  email: string
  company: string
}

export interface CalculatorInputs {
  supportPeople: number
  salary: number
  selectedCompetitor: string
  currency: Currency
}

export interface CalculatorData extends LeadData, CalculatorInputs {}

export interface LineItem {
  label: string
  description: string
  unitPriceEUR: number
  quantity: number
  quantityLabel: string | null
  totalEUR: number
}

export interface KPIMetric {
  name: string
  currentValue: string
  withWilmo: string
  improvement: string
  icon: string
}

export interface CXImprovement {
  title: string
  description: string
  impact: string
}

export interface Calculations {
  tier: {
    name: string
    price: number
    maxTickets: number
  }
  ticketCount: number
  peopleCount: number
  competitor: {
    id: string
    name: string
  }
  currentCostEUR: number
  wilmoCostEUR: number
  peopleNeededWithWilmo: number
  peopleSaved: number
  salarySavingsEUR: number
  totalSavingsEUR: number
  annualSavingsEUR: number
  automationPercent: number
  currentTotalCostEUR: number
  newTotalCostEUR: number
  currentLineItems: LineItem[]
  wilmoLineItems: LineItem[]
  salaryPerEmployeeEUR: number
  kpis: KPIMetric[]
  cxImprovements: CXImprovement[]
}

export const AUTOMATION_RATE = 0.8
export const TICKETS_PER_EMPLOYEE = 1000
export const DEFAULT_SALARY_EUR = 25000 / 7.46

export const competitors = [
  {
    id: "zendesk",
    name: "Zendesk",
    lineItems: [
      { label: "Suite Professional", perAgent: true, amount: 115, currency: "USD", description: "per agent/month" },
    ],
    costPerEmployeeEUR: 115 / 1.08, // ~106 EUR
  },
  {
    id: "freshdesk",
    name: "Freshdesk",
    lineItems: [
      { label: "Enterprise", perAgent: true, amount: 79, currency: "USD", description: "per agent/month" },
    ],
    costPerEmployeeEUR: 79 / 1.08, // ~73 EUR
  },
  {
    id: "dixa",
    name: "Dixa",
    lineItems: [
      { label: "Growth", perAgent: true, amount: 99, currency: "EUR", description: "per agent/month" },
    ],
    costPerEmployeeEUR: 99,
  },
  {
    id: "gorgias",
    name: "Gorgias",
    lineItems: [
      { label: "Pro Plan", perAgent: false, amount: 360, currency: "USD", description: "for 2,000 tickets/month" },
    ],
    costPerEmployeeEUR: 360 / 1.08, // ~333 EUR (ticket-based, not per agent)
  },
  {
    id: "herodesk",
    name: "Herodesk",
    lineItems: [
      { label: "Plus", perAgent: true, amount: 40, currency: "EUR", description: "per user/month" },
    ],
    costPerEmployeeEUR: 40,
  },
  {
    id: "other",
    name: "Other software",
    lineItems: [
      { label: "Estimated cost", perAgent: true, amount: 80, currency: "EUR", description: "per agent/month" },
    ],
    costPerEmployeeEUR: 80,
  },
]

export const pricingTiers = [
  { name: "Basic", price: 1000, maxTickets: 1000 },
  { name: "Pro", price: 3000, maxTickets: 5000 },
  { name: "Advanced", price: 5000, maxTickets: 10000 },
  { name: "Enterprise", price: 10000, maxTickets: 25000 },
]

export function getTierForTickets(tickets: number) {
  for (const tier of pricingTiers) {
    if (tickets <= tier.maxTickets) {
      return tier
    }
  }
  return pricingTiers[pricingTiers.length - 1]
}

export function calculateROI(
  supportPeople: number,
  salaryEUR: number,
  competitorId: string
): Calculations | null {
  const competitor = competitors.find((c) => c.id === competitorId)
  
  if (supportPeople <= 0 || !competitor) {
    return null
  }

  const ticketCount = supportPeople * TICKETS_PER_EMPLOYEE
  const currentCostEUR = supportPeople * competitor.costPerEmployeeEUR
  const tier = getTierForTickets(ticketCount)
  const wilmoCostEUR = tier.price

  const peopleNeededWithWilmo = Math.ceil(supportPeople * (1 - AUTOMATION_RATE))
  const peopleSaved = supportPeople - peopleNeededWithWilmo

  const salarySavingsEUR = peopleSaved * salaryEUR
  const totalSavingsEUR = salarySavingsEUR + currentCostEUR - wilmoCostEUR
  const annualSavingsEUR = totalSavingsEUR * 12

  const currentTotalCostEUR = currentCostEUR + (supportPeople * salaryEUR)
  const newTotalCostEUR = wilmoCostEUR + (peopleNeededWithWilmo * salaryEUR)

  const currentLineItems = competitor.lineItems.map((item) => {
    let quantity: number
    let unitPriceEUR: number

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
      quantity = supportPeople
    } else {
      quantity = 1
    }

    const totalEUR = unitPriceEUR * quantity

    return {
      label: item.label,
      description: item.description,
      unitPriceEUR,
      quantity,
      quantityLabel: item.perAgent ? "agents" : null,
      totalEUR,
    }
  })

  currentLineItems.push({
    label: "Staff costs",
    description: `${supportPeople} employees`,
    unitPriceEUR: salaryEUR,
    quantity: supportPeople,
    quantityLabel: "people",
    totalEUR: supportPeople * salaryEUR,
  })

  const wilmoLineItems = [
    {
      label: `Wilmo ${tier.name}`,
      description: `up to ${tier.maxTickets.toLocaleString()} tickets`,
      unitPriceEUR: wilmoCostEUR,
      quantity: 1,
      quantityLabel: null,
      totalEUR: wilmoCostEUR,
    },
    {
      label: "Staff costs",
      description: `${peopleNeededWithWilmo} employees (reduced from ${supportPeople})`,
      unitPriceEUR: salaryEUR,
      quantity: peopleNeededWithWilmo,
      quantityLabel: "people",
      totalEUR: peopleNeededWithWilmo * salaryEUR,
    },
  ]

  const costPerTicketCurrent = Math.round((currentTotalCostEUR / ticketCount) * 100) / 100
  const costPerTicketWilmo = Math.round((tier.price / tier.maxTickets) * 100) / 100

  const kpis: KPIMetric[] = [
    {
      name: "First Response Time",
      currentValue: "4-8 hours",
      withWilmo: "< 5 minutes",
      improvement: "98% faster",
      icon: "clock",
    },
    {
      name: "Resolution Time",
      currentValue: "24-48 hours",
      withWilmo: "< 15 minutes",
      improvement: "95% faster",
      icon: "check",
    },
    {
      name: "CSAT Score",
      currentValue: "70-75%",
      withWilmo: "92%+",
      improvement: "+20 points",
      icon: "smile",
    },
    {
      name: "Cost Per Ticket",
      currentValue: `€${costPerTicketCurrent.toFixed(2)}`,
      withWilmo: `€${costPerTicketWilmo.toFixed(2)}`,
      improvement: `${Math.round((1 - costPerTicketWilmo / costPerTicketCurrent) * 100)}% lower`,
      icon: "dollar",
    },
    {
      name: "Support Availability",
      currentValue: "Business hours",
      withWilmo: "24/7/365",
      improvement: "Always on",
      icon: "globe",
    },
    {
      name: "Ticket Backlog",
      currentValue: "Growing",
      withWilmo: "Zero backlog",
      improvement: "Eliminated",
      icon: "inbox",
    },
  ]

  const cxImprovements: CXImprovement[] = [
    {
      title: "Instant Responses",
      description: "Accurate answers in seconds, not hours.",
      impact: "92% CSAT",
    },
    {
      title: "Consistent Quality",
      description: "Every response follows your brand voice perfectly.",
      impact: "100% compliance",
    },
    {
      title: "Multilingual Support",
      description: "Serve customers in 50+ languages automatically.",
      impact: "Global reach",
    },
    {
      title: "Proactive Resolution",
      description: "AI resolves issues before they escalate.",
      impact: "35% fewer escalations",
    },
    {
      title: "Seamless Handoffs",
      description: "Full context passed to agents when needed.",
      impact: "60% faster handoffs",
    },
    {
      title: "Real Actions",
      description: "Check orders, process returns, update accounts.",
      impact: "Full integration",
    },
  ]

  return {
    tier,
    ticketCount,
    peopleCount: supportPeople,
    competitor: {
      id: competitor.id,
      name: competitor.name,
    },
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
    salaryPerEmployeeEUR: salaryEUR,
    kpis,
    cxImprovements,
  }
}
