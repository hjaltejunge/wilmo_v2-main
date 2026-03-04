'use client'

import { useState } from "react"
import { Package, RotateCcw, HelpCircle, XCircle, UserCheck, Globe, PackageCheck, Edit3, MousePointerClick } from "lucide-react"
import { SectionHeader } from "@/components/patterns"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  OrderTrackingDemo,
  ReturnDemo,
  RefundDemo,
  ProductQuestionsDemo,
  CancellationDemo,
  InStockDemo,
  OrderEditDemo,
  HandoverDemo,
  MultilingualDemo,
} from "@/components/demo/scenarios"

type DemoType = "order-tracking" | "returns" | "refunds" | "product-questions" | "cancellations" | "in-stock" | "order-edit" | "handover" | "multilingual" | null

const useCases = [
  {
    icon: Package,
    title: "Order Tracking",
    description: "Customers get instant updates on their orders. Wilmo pulls real-time data from your systems and responds in seconds.",
    demoType: "order-tracking" as DemoType,
  },
  {
    icon: RotateCcw,
    title: "Returns",
    description: "Automate return requests with return labels. Wilmo creates the return, generates a label, and guides customers through the process.",
    demoType: "returns" as DemoType,
  },
  {
    icon: RotateCcw,
    title: "Refunds",
    description: "Process refunds instantly through Shopify. Duplicate charges, order issues, or price adjustments - handled automatically.",
    demoType: "refunds" as DemoType,
  },
  {
    icon: HelpCircle,
    title: "Product Questions",
    description: "Answer sizing, compatibility, and stock questions instantly using your product catalog and knowledge base.",
    demoType: "product-questions" as DemoType,
  },
  {
    icon: XCircle,
    title: "Cancellations",
    description: "Process order cancellations instantly. Wilmo cancels the order, initiates refunds, and confirms everything automatically.",
    demoType: "cancellations" as DemoType,
  },
  {
    icon: PackageCheck,
    title: "In Stock Questions",
    description: "Check product availability instantly. Wilmo queries your inventory in real-time and notifies customers when items are back.",
    demoType: "in-stock" as DemoType,
  },
  {
    icon: Edit3,
    title: "Order Edits",
    description: "Change delivery addresses, update quantities, or modify orders before shipping - all handled automatically.",
    demoType: "order-edit" as DemoType,
  },
  {
    icon: UserCheck,
    title: "Handover to Human",
    description: "Complex cases get a draft response ready for review. Your team just clicks send - no typing required.",
    demoType: "handover" as DemoType,
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Serve customers in their native language. Support 40+ languages without hiring multilingual staff.",
    demoType: "multilingual" as DemoType,
  },
]

function getDemoContent(demoType: DemoType) {
  switch (demoType) {
    case "order-tracking":
      return <OrderTrackingDemo variant="chat" height="500px" />
    case "returns":
      return <ReturnDemo variant="email" height="550px" />
    case "refunds":
      return <RefundDemo variant="chat" height="500px" />
    case "product-questions":
      return <ProductQuestionsDemo variant="chat" height="500px" />
    case "cancellations":
      return <CancellationDemo variant="chat" height="500px" />
    case "in-stock":
      return <InStockDemo variant="chat" height="500px" />
    case "order-edit":
      return <OrderEditDemo variant="chat" height="500px" />
    case "handover":
      return <HandoverDemo variant="email" height="600px" />
    case "multilingual":
      return <MultilingualDemo variant="chat" height="500px" />
    default:
      return null
  }
}

function getDemoTitle(demoType: DemoType) {
  switch (demoType) {
    case "order-tracking":
      return "Order Tracking"
    case "returns":
      return "Returns"
    case "refunds":
      return "Refunds"
    case "product-questions":
      return "Product Questions"
    case "cancellations":
      return "Cancellations"
    case "in-stock":
      return "In Stock Questions"
    case "order-edit":
      return "Order Edits"
    case "handover":
      return "Handover to Human"
    case "multilingual":
      return "Multilingual Support"
    default:
      return ""
  }
}

export function ProductUseCases() {
  const [activeDemo, setActiveDemo] = useState<DemoType>(null)

  return (
    <section id="use-cases" className="py-24 lg:py-32 border-t border-border scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Use Cases"
          title={<>Every customer inquiry,<br />handled automatically</>}
        />

        {/* Demo indicator */}
        <div className="mt-12 flex justify-end">
          <div className="flex items-center gap-2 text-sm text-primary">
            <MousePointerClick className="w-4 h-4" />
            <span className="font-medium">Click any card to see a demo</span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <div className="mt-4 grid md:grid-cols-2 lg:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden">
          {useCases.map((useCase, i) => {
            const isClickable = useCase.demoType !== null
            // 9 items in 3x3 grid
            // Bottom border: all except last row (indices 0-5 need bottom border on lg)
            const needsBottomBorderLg = i < 6
            // Medium (2 cols): last row is item 8 alone
            const needsBottomBorderMd = i < 8
            // Mobile: all except last
            const needsBottomBorder = i < 8
            // Right border: not last in row
            const needsRightBorderMd = i % 2 === 0
            const needsRightBorderLg = i % 3 !== 2
            return (
              <div
                key={useCase.title}
                onClick={() => isClickable && setActiveDemo(useCase.demoType)}
                className={`group p-6 lg:p-8 border-border
                  ${needsBottomBorder ? "border-b" : ""}
                  ${!needsBottomBorderMd ? "md:border-b-0" : ""}
                  ${!needsBottomBorderLg ? "lg:border-b-0" : ""}
                  ${needsRightBorderMd ? "md:border-r" : ""}
                  ${needsRightBorderLg ? "lg:border-r" : ""}
                  ${isClickable ? "cursor-pointer hover:bg-muted/50 transition-colors" : ""}
                `}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <useCase.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                      {useCase.title}
                      {isClickable && (
                        <span className="text-xs font-normal text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          Demo
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {useCase.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Demo Modal */}
      <Dialog open={activeDemo !== null} onOpenChange={(open) => !open && setActiveDemo(null)}>
        <DialogContent size="4xl" className="p-0 overflow-hidden">
          <div className="p-4 border-b border-border">
            <DialogTitle className="text-lg font-semibold">{getDemoTitle(activeDemo)}</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">See how Wilmo handles this automatically</DialogDescription>
          </div>
          <div className="p-0">
            {getDemoContent(activeDemo)}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
