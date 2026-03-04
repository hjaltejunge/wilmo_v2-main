export interface FunnelVariant {
  id: string
  name: string
  page1: {
    headline: string
    headlineHighlight: string
    subheadline: string
    benefitPills: string[]
    ctaText: string
  }
  page2: {
    stepLabel: string
    headline: string
    headlineHighlight: string
    subheadline: string
    warningTitle: string
    warningText: string
  }
  page3: {
    stepLabel: string
    headline: string
    headlineHighlight: string
    subheadline: string
    contractOfferTitle: string
    contractOfferText: string
  }
  page4: {
    stepLabel: string
    headline: string
    headlineHighlight: string
    subheadline: string
    savingsLabel: string
    bookingTitle: string
    bookingSubtitle: string
    finalCtaText: string
  }
}

export const variants: Record<string, FunnelVariant> = {
  // Variation A - Cost-focused, direct messaging
  a: {
    id: "a",
    name: "Cost Savings Focus",
    page1: {
      headline: "Calculate your",
      headlineHighlight: "AI support savings",
      subheadline: "See exactly how much you could save by switching to AI-powered customer support. Get a personalized cost analysis for your business.",
      benefitPills: ["Cut costs by 70%", "24/7 instant responses", "Live in under 1 hour"],
      ctaText: "Calculate My Savings",
    },
    page2: {
      stepLabel: "Step 1 of 3: Current State Analysis",
      headline: "Your current",
      headlineHighlight: "monthly costs",
      subheadline: "Here's what you're spending on customer support — and where the money is going",
      warningTitle: "The hidden cost of slow support",
      warningText: "Research shows that 75% of customers expect a response within 5 minutes. Long wait times lead to cart abandonment, negative reviews, and customer churn.",
    },
    page3: {
      stepLabel: "Step 2 of 3: Your Future with Wilmo",
      headline: "Your costs",
      headlineHighlight: "with Wilmo",
      subheadline: "See how AI-powered support transforms your costs and customer experience",
      contractOfferTitle: "Locked into a contract? We've got you covered.",
      contractOfferText: "We'll subtract your remaining contract costs from Wilmo's pricing until your contract ends. Zero additional costs during your transition.",
    },
    page4: {
      stepLabel: "Step 3 of 3: Your Savings Summary",
      headline: "Your potential",
      headlineHighlight: "savings",
      subheadline: "Here's the full picture of what you could save by switching to Wilmo",
      savingsLabel: "Your Annual Savings",
      bookingTitle: "Book Your Demo",
      bookingSubtitle: "See how to achieve these savings with a personalized walkthrough",
      finalCtaText: "Book Your Demo Now",
    },
  },

  // Variation B - Customer Experience focus
  b: {
    id: "b",
    name: "Customer Experience Focus",
    page1: {
      headline: "Transform your",
      headlineHighlight: "customer support",
      subheadline: "Deliver instant, 24/7 support that delights customers while cutting costs. See what AI can do for your business.",
      benefitPills: ["92% customer satisfaction", "Instant responses", "Never miss a ticket"],
      ctaText: "See Your Potential",
    },
    page2: {
      stepLabel: "Step 1 of 3: Where You Are Today",
      headline: "Your current",
      headlineHighlight: "support reality",
      subheadline: "Understanding where you are helps us show you where you could be",
      warningTitle: "Your customers are waiting",
      warningText: "Every minute of delay risks losing a sale. Modern customers expect instant answers — and they'll go elsewhere if they don't get them.",
    },
    page3: {
      stepLabel: "Step 2 of 3: The Wilmo Difference",
      headline: "World-class support,",
      headlineHighlight: "powered by AI",
      subheadline: "Imagine every customer getting instant, accurate help — 24/7, in any language",
      contractOfferTitle: "Switch without the risk",
      contractOfferText: "Already committed to another platform? We'll cover the overlap. No double payments, no stress.",
    },
    page4: {
      stepLabel: "Step 3 of 3: Your Transformation",
      headline: "The support experience",
      headlineHighlight: "you deserve",
      subheadline: "Better for your customers, better for your team, better for your bottom line",
      savingsLabel: "Your Annual Impact",
      bookingTitle: "Start Your Transformation",
      bookingSubtitle: "Let us show you how world-class support is within reach",
      finalCtaText: "Schedule Your Demo",
    },
  },

  // Variation C - Problem/Pain focused
  c: {
    id: "c",
    name: "Problem Focus",
    page1: {
      headline: "Stop losing customers to",
      headlineHighlight: "slow support",
      subheadline: "Every unanswered ticket is a lost sale. Calculate how much your current support is really costing you.",
      benefitPills: ["Fix response times", "Eliminate backlog", "Scale without hiring"],
      ctaText: "Analyze My Support",
    },
    page2: {
      stepLabel: "Step 1 of 3: The Problem",
      headline: "What slow support",
      headlineHighlight: "is costing you",
      subheadline: "The real cost isn't just salaries — it's the customers you're losing every day",
      warningTitle: "The math doesn't lie",
      warningText: "Slow response times cost e-commerce brands 15-30% of potential revenue. How much are you leaving on the table?",
    },
    page3: {
      stepLabel: "Step 2 of 3: The Solution",
      headline: "What if support",
      headlineHighlight: "just worked?",
      subheadline: "No more backlog. No more angry customers. No more hiring headaches.",
      contractOfferTitle: "No excuses needed",
      contractOfferText: "Stuck with another provider? We'll absorb the overlap cost. Nothing stopping you from making the switch.",
    },
    page4: {
      stepLabel: "Step 3 of 3: Your New Reality",
      headline: "From problem to",
      headlineHighlight: "profit",
      subheadline: "Turn support from a cost center into a competitive advantage",
      savingsLabel: "Your Annual Recovery",
      bookingTitle: "Fix Your Support",
      bookingSubtitle: "See exactly how to eliminate the problems holding you back",
      finalCtaText: "Get the Solution",
    },
  },
}

export function getVariant(variantId: string): FunnelVariant {
  return variants[variantId] || variants.a
}
