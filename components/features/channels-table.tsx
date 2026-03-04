"use client"

import { Check, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChannelColumn {
  label: string
  active: boolean
}

const capabilities = [
  { label: "Order Tracking", description: "Instant updates on order status" },
  { label: "Returns", description: "Automate return requests with labels" },
  { label: "Refunds", description: "Process refunds through Shopify" },
  { label: "Product Questions", description: "Answer sizing, compatibility, stock" },
  { label: "Cancellations", description: "Cancel orders and initiate refunds" },
  { label: "In Stock Questions", description: "Real-time inventory queries" },
  { label: "Order Edits", description: "Change addresses, quantities, details" },
  { label: "Handover to Human", description: "Draft responses for complex cases" },
  { label: "Multilingual Support", description: "40+ languages supported" },
]

const allColumns: ChannelColumn[] = [
  { label: "Chat", active: true },
  { label: "Email", active: true },
  { label: "Phone", active: false },
  { label: "Instagram", active: false },
  { label: "Facebook", active: false },
  { label: "Trustpilot", active: false },
]

interface ChannelsTableProps {
  /** Show all 4 channel (default) or just active ones */
  showUpcoming?: boolean
  className?: string
}

export function ChannelsTable({ showUpcoming = true, className }: ChannelsTableProps) {
  const columns = showUpcoming ? allColumns : allColumns.filter((col) => col.active)
  const colWidth = showUpcoming ? "80px" : "100px"
  const gridCols = `1fr ${columns.map(() => colWidth).join(" ")}`

  return (
    <div className={cn("overflow-x-auto", className)}>
      <div
        className={cn(
          "border border-border rounded-sm overflow-hidden",
          showUpcoming && "min-w-[720px]"
        )}
      >
        {/* Header */}
        <div
          className="bg-secondary/50"
          style={{ display: "grid", gridTemplateColumns: gridCols }}
        >
          <div className="p-4 font-medium text-sm">Capability</div>
          {columns.map((col) => (
              <div
                key={col.label}
                className="p-4 font-medium text-sm text-center border-l border-border"
              >
                <div
                  className={cn(
                    "flex flex-col items-center justify-center gap-1",
                    !col.active && "text-muted-foreground"
                  )}
                >
                  <span>{col.label}</span>
                  {!col.active && (
                    <span className="text-[10px] font-medium uppercase tracking-wider bg-primary/10 text-primary px-1.5 py-0.5 rounded-sm leading-none">
                      Soon
                    </span>
                  )}
                </div>
              </div>
          ))}
        </div>

        {/* Rows */}
        {capabilities.map((capability, index) => (
          <div
            key={capability.label}
            className={cn(index !== capabilities.length - 1 && "border-b border-border")}
            style={{ display: "grid", gridTemplateColumns: gridCols }}
          >
            <div className="p-4">
              <span className="text-sm font-medium">{capability.label}</span>
              <p className="text-xs text-muted-foreground mt-0.5">
                {capability.description}
              </p>
            </div>
            {columns.map((col) => (
              <div
                key={col.label}
                className="p-4 flex items-center justify-center border-l border-border"
              >
                {col.active ? (
                  <Check className="w-5 h-5 text-primary" />
                ) : (
                  <Clock className="w-4 h-4 text-muted-foreground/50" />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
