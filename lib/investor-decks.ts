// Investor deck configurations
// Each deck has a simple ID for clean URLs

export interface InvestorDeck {
  id: string
  title: string
  description: string
  slideIds: string[]
  createdAt: string
}

export const investorDecks: Record<string, InvestorDeck> = {
  "1": {
    id: "1",
    title: "Angel Round",
    description: "1M DKK @ 50M DKK valuation",
    slideIds: [
      "bridge-title",
      "bridge-traction",
      "bridge-ask",
    ],
    createdAt: "2026-01-30",
  },
}

export function getDeck(id: string): InvestorDeck | undefined {
  return investorDecks[id]
}

export function getAllDeckIds(): string[] {
  return Object.keys(investorDecks)
}
