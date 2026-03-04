"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { User } from "lucide-react"

interface DanishExample {
  category: string
  title: string
  messages: { text: string; timestamp: string }[]
}

const danishExamples: Record<string, DanishExample> = {
  Shipping: {
    category: "Shipping",
    title: "Hvor er min pakke?",
    messages: [
      {
        text: "Hej, jeg bestilte for en uge siden men har stadig ikke modtaget min pakke. Kan I hjælpe?",
        timestamp: "10:23",
      },
    ],
  },
  "Return Requests": {
    category: "Return Requests",
    title: "Returnering",
    messages: [
      {
        text: "Hej, jeg vil gerne returnere en trøje fra ordre #67890. Den passer desværre ikke - den er for lille.",
        timestamp: "14:15",
      },
    ],
  },
  "Product Defect": {
    category: "Product Defect",
    title: "Defekt produkt",
    messages: [
      {
        text: "Min ordre #11111 er ankommet i stykker. Glasvasen er helt smadret. Her er et billede:",
        timestamp: "11:42",
      },
      {
        text: "[Billede af beskadiget vare vedhæftet]",
        timestamp: "11:42",
      },
    ],
  },
  "Order Edits": {
    category: "Order Edits",
    title: "Ændring af ordre",
    messages: [
      {
        text: "Jeg har lige afgivet ordre #22222 men kom til at skrive forkert leveringsadresse. Kan I ændre den til: Nørrebrogade 42, 2200 København N?",
        timestamp: "15:20",
      },
    ],
  },
  "Pre-Sales": {
    category: "Pre-Sales",
    title: "Produktspørgsmål",
    messages: [
      {
        text: "Hej, jeg er interesseret i den Nordic Wool Sweater. Kan I fortælle mig om størrelser og materialer?",
        timestamp: "09:15",
      },
    ],
  },
  "In Stock Questions": {
    category: "In Stock Questions",
    title: "Lagerstatus",
    messages: [
      {
        text: "Er Vintage Leather Jacket i størrelse L stadig på lager?",
        timestamp: "16:30",
      },
    ],
  },
  "Cancel Order": {
    category: "Cancel Order",
    title: "Annullering",
    messages: [
      {
        text: "Jeg skal have annulleret min ordre #33333. Kan I hjælpe med det?",
        timestamp: "13:10",
      },
    ],
  },
}

interface TicketExampleDialogProps {
  category: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TicketExampleDialog({ category, open, onOpenChange }: TicketExampleDialogProps) {
  if (!category) return null

  const example = danishExamples[category]

  if (!example) return null

  const firstMessage = example.messages[0]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        size="lg" 
        className="rounded-sm"
        onEscapeKeyDown={(e) => e.stopPropagation()}
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-serif font-medium">{example.title}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Eksempel på en kunde henvendelse
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          {/* Customer message */}
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-foreground">Kunde</span>
                {firstMessage?.timestamp && (
                  <span className="text-xs text-muted-foreground">{firstMessage.timestamp}</span>
                )}
              </div>
              <div className="bg-muted/50 border border-border rounded-sm p-4">
                <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                  {firstMessage?.text}
                </p>
              </div>
            </div>
          </div>

          {/* Show additional customer messages if any */}
          {example.messages.slice(1, 2).map((msg, i) => (
            <div key={i} className="flex gap-3 mt-3">
              <div className="w-10 h-10 shrink-0" />
              <div className="flex-1">
                <div className="bg-muted/50 border border-border rounded-sm p-4">
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
