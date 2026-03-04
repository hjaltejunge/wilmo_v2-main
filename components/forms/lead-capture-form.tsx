"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { getHubSpotCookie, identifyHubSpotContact } from "@/lib/hubspot"
import { cn } from "@/lib/utils"

type FormStatus = "idle" | "submitting" | "success" | "error"

interface LeadCaptureFormProps {
  className?: string
  onSuccess?: () => void
  successTitle?: string
  successMessage?: string
  submitLabel?: string
  source?: string
}

export function LeadCaptureForm({
  className,
  onSuccess,
  successTitle = "Thanks for Your Interest!",
  successMessage = "We'll be in touch soon to discuss how Wilmo can help your business.",
  submitLabel = "Get Started",
  source = "Website - Lead Form",
}: LeadCaptureFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle")
  const [formData, setFormData] = useState({
    email: "",
    website: "",
    tickets_per_month: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")

    try {
      const hutk = getHubSpotCookie()

      const response = await fetch("/api/forms/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          website: formData.website,
          tickets_per_month: formData.tickets_per_month
            ? Number(formData.tickets_per_month)
            : undefined,
          source,
          context: {
            hutk,
            pageUri:
              typeof window !== "undefined" ? window.location.href : undefined,
            pageName:
              typeof document !== "undefined" ? document.title : undefined,
          },
        }),
      })

      const result = await response.json()

      if (!response.ok || result.error) {
        throw new Error(result.message || "Failed to submit form")
      }

      identifyHubSpotContact({ email: formData.email })

      setStatus("success")
      setFormData({ email: "", website: "", tickets_per_month: "" })
      onSuccess?.()
    } catch {
      setStatus("error")
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          "text-center p-8 bg-card border border-border rounded-sm",
          className
        )}
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-sm bg-primary/10 mb-6">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-serif font-medium text-foreground mb-4">
          {successTitle}
        </h3>
        <p className="text-muted-foreground mb-6">{successMessage}</p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Submit Another Request
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)}>
      <div className="space-y-2">
        <Label htmlFor="lead-email">Work Email</Label>
        <Input
          id="lead-email"
          name="email"
          type="email"
          placeholder="you@company.com"
          value={formData.email}
          onChange={handleChange}
          required
          className="rounded-sm"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="lead-website">Website</Label>
        <Input
          id="lead-website"
          name="website"
          type="text"
          placeholder="yourstore.com"
          value={formData.website}
          onChange={handleChange}
          required
          className="rounded-sm"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="lead-tickets">Monthly Support Tickets</Label>
        <Input
          id="lead-tickets"
          name="tickets_per_month"
          type="number"
          placeholder="500"
          value={formData.tickets_per_month}
          onChange={handleChange}
          required
          className="rounded-sm"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={status === "submitting"}
        className="w-full"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            {submitLabel}
            <Send className="w-4 h-4" />
          </>
        )}
      </Button>

      {status === "error" && (
        <p className="text-sm text-destructive text-center">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  )
}
