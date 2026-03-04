"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowRight, Loader2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { identifyHubSpotContact } from "@/lib/hubspot"

interface LeadCaptureModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  redirectTo?: string
  title?: string
  description?: string
}

export function LeadCaptureModal({
  open,
  onOpenChange,
  redirectTo = "/get-demo/watch",
  title = "Watch the full demo",
  description = "Enter your details to unlock the complete product walkthrough and see how Wilmo can transform your customer support.",
}: LeadCaptureModalProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  })

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const canSubmit =
    formData.name.trim() &&
    formData.email.trim() &&
    isValidEmail(formData.email) &&
    formData.company.trim() &&
    !isSubmitting

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return

    setIsSubmitting(true)
    setError(null)

    try {
      const nameParts = formData.name.trim().split(" ")
      const firstName = nameParts[0] || formData.name
      const lastName = nameParts.slice(1).join(" ") || ""

      identifyHubSpotContact({
        email: formData.email,
        firstname: firstName,
        lastname: lastName,
        company: formData.company,
      })

      localStorage.setItem("leadCaptureData", JSON.stringify({
        ...formData,
        capturedAt: new Date().toISOString(),
      }))

      router.push(redirectTo)
    } catch (err) {
      console.error("Error submitting lead:", err)
      setError("Something went wrong. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md" className="p-0 overflow-hidden">
        <div className="p-8">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-serif font-medium tracking-tight">
              {title}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground mt-2">
              {description}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-destructive/10 border border-destructive/20 rounded-sm text-sm text-destructive"
              >
                {error}
              </motion.div>
            )}

            <div>
              <Label htmlFor="lead-name">Full name</Label>
              <Input
                id="lead-name"
                type="text"
                placeholder="John Smith"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1.5 rounded-sm"
                required
                autoFocus
              />
            </div>

            <div>
              <Label htmlFor="lead-email">Work email</Label>
              <Input
                id="lead-email"
                type="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={cn(
                  "mt-1.5 rounded-sm",
                  formData.email && !isValidEmail(formData.email) && "border-destructive focus-visible:ring-destructive/50"
                )}
                required
              />
              {formData.email && !isValidEmail(formData.email) && (
                <p className="mt-1 text-xs text-destructive">Please enter a valid email address</p>
              )}
            </div>

            <div>
              <Label htmlFor="lead-company">Company name</Label>
              <Input
                id="lead-company"
                type="text"
                placeholder="Acme Inc"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="mt-1.5 rounded-sm"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full mt-6"
              size="lg"
              disabled={!canSubmit}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Unlocking...
                </>
              ) : (
                <>
                  Watch Demo Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center pt-2">
              No spam. We&apos;ll only contact you about Wilmo.
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
