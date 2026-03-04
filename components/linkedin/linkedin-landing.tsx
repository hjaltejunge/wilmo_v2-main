"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  Clock,
  Check,
  CheckCircle2,
  Mail,
  Loader2,
  Zap,
  Shield,
  TrendingUp,
} from "lucide-react"
import { format, isSameDay, parseISO, startOfDay } from "date-fns"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { identifyHubSpotContact } from "@/lib/hubspot"

const logos = [
  {
    name: "Viamaja",
    src: "/assets/customers/viamaja-logo.svg",
    width: 80,
    height: 28,
  },
  {
    name: "Planet Nusa",
    src: "/assets/customers/planet-nusa-logo-black.svg",
    width: 80,
    height: 28,
  },
  {
    name: "Molley and My",
    src: "/assets/customers/molley-and-my.webp",
    width: 80,
    height: 28,
  },
  {
    name: "Matchwinner",
    src: "/assets/customers/matchwinner-logo-black.avif",
    width: 80,
    height: 28,
  },
]

const benefits = [
  {
    icon: Zap,
    title: "78% Ticket Automation",
    description: "Average automation rate across customers",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Never miss a customer inquiry",
  },
  {
    icon: TrendingUp,
    title: "2x Faster Resolution",
    description: "Instant responses to common questions",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliant infrastructure",
  },
]

const ticketVolumeOptions = [
  { value: "0-500", label: "0 - 500" },
  { value: "500-2000", label: "500 - 2,000" },
  { value: "2000-10000", label: "2,000 - 10,000" },
  { value: "10000+", label: "10,000+" },
]

const DEFAULT_MEETING_SLUG =
  process.env.NEXT_PUBLIC_DEFAULT_MEETING_SLUG || "villads-leth"

type AvailableSlot = {
  start: string
  duration: number
}

export function LinkedInLanding() {
  const [step, setStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoadingSlots, setIsLoadingSlots] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [useFallbackForm, setUseFallbackForm] = useState(false)
  const [fallbackSubmitted, setFallbackSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    ticketVolume: "",
  })
  const [fallbackFormData, setFallbackFormData] = useState({
    email: "",
    website: "",
    tickets_per_month: "",
  })
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null)
  const [availableSlots, setAvailableSlots] = useState<AvailableSlot[]>([])
  const [availableDates, setAvailableDates] = useState<Date[]>([])

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone

  const fetchAvailability = useCallback(async () => {
    setIsLoadingSlots(true)
    setError(null)

    try {
      const response = await fetch(
        `/api/meetings/${encodeURIComponent(DEFAULT_MEETING_SLUG)}/availability?timezone=${encodeURIComponent(timezone)}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.message || "Failed to fetch availability")
      }

      if (data.slots && data.slots.length > 0) {
        setAvailableSlots(data.slots as AvailableSlot[])

        const uniqueDates = Array.from(
          new Set(
            (data.slots as AvailableSlot[]).map((slot) =>
              startOfDay(parseISO(slot.start)).toISOString()
            )
          )
        ).map((dateStr) => new Date(dateStr))

        setAvailableDates(uniqueDates)
        setUseFallbackForm(false)
      } else {
        setAvailableSlots([])
        setAvailableDates([])
      }
    } catch (err) {
      console.error("Error fetching availability:", err)
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load available times. Please try again later."
      )
      setUseFallbackForm(true)
    } finally {
      setIsLoadingSlots(false)
    }
  }, [timezone])

  const handleFallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/forms/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fallbackFormData.email,
          website: fallbackFormData.website,
          tickets_per_month: fallbackFormData.tickets_per_month
            ? Number(fallbackFormData.tickets_per_month)
            : 500,
          source: "LinkedIn Landing Page",
          context: {
            pageUri: typeof window !== "undefined" ? window.location.href : undefined,
            pageName: "LinkedIn Landing Page",
          },
        }),
      })

      const result = await response.json()

      if (!response.ok || result.error) {
        throw new Error(result.message || "Failed to submit form")
      }

      setFallbackSubmitted(true)
    } catch (err) {
      console.error("Error submitting fallback form:", err)
      setError(
        err instanceof Error
          ? err.message
          : "Failed to submit. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    fetchAvailability()
  }, [fetchAvailability])

  const slotsForSelectedDate = selectedDate
    ? availableSlots.filter((slot) =>
        isSameDay(parseISO(slot.start), selectedDate)
      )
    : []

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedSlot || !selectedDate) return

    setIsSubmitting(true)
    setError(null)

    try {
      const nameParts = formData.name.trim().split(" ")
      const firstName = nameParts[0] || formData.name
      const lastName = nameParts.slice(1).join(" ") || "-"

      const response = await fetch(
        `/api/meetings/${encodeURIComponent(DEFAULT_MEETING_SLUG)}/book`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName,
            lastName,
            email: formData.email,
            startTime: selectedSlot.start,
            duration: selectedSlot.duration * 60000,
            timezone,
            source: "LinkedIn Landing Page",
          }),
        }
      )

      const result = await response.json()

      if (!response.ok || result.error) {
        throw new Error(result.message || "Failed to book meeting")
      }

      identifyHubSpotContact({
        email: formData.email,
        firstname: firstName,
        lastname: lastName,
        company: formData.company,
        hs_lead_source: "LinkedIn",
      })

      setIsSubmitted(true)
    } catch (err) {
      console.error("Error booking meeting:", err)
      setError(
        err instanceof Error
          ? err.message
          : "Failed to book meeting. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const canProceedToStep2 = selectedDate && selectedSlot

  const canSubmit =
    formData.name.trim() &&
    formData.email.trim() &&
    isValidEmail(formData.email) &&
    formData.company.trim() &&
    formData.ticketVolume &&
    !isSubmitting

  const handleNextStep = () => {
    if (canProceedToStep2) {
      setStep(2)
    }
  }

  const handlePrevStep = () => {
    setStep(1)
  }

  const isDateAvailable = (date: Date) => {
    return availableDates.some((availableDate) =>
      isSameDay(availableDate, date)
    )
  }

  const disabledDays = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (date < today) return true
    return !isDateAvailable(date)
  }

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date)
    setSelectedSlot(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">
                  W
                </span>
              </div>
              <span className="font-serif font-medium text-foreground">
                Wilmo
              </span>
            </Link>
            <Link href="/demo">
              <Button variant="ghost" size="sm">
                Regular Demo Page
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 pb-8 lg:pt-36 lg:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left side - Value Proposition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-primary/10 border border-primary/20 text-sm font-medium mb-6">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
                </span>
                <span className="text-primary">Limited availability</span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground leading-[1.1]">
                Automate 78% of your
                <br />
                <span className="text-primary">customer support</span>
              </h1>

              {/* Subheadline */}
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
                See how leading e-commerce brands use Wilmo AI to resolve
                refunds, shipping, and product questions 24/7 — without adding
                headcount.
              </p>

              {/* Benefits Grid */}
              <div className="mt-10 grid grid-cols-2 gap-4">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                      <benefit.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {benefit.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Proof */}
              <div className="mt-10 pt-8 border-t border-border">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
                  Trusted by leading brands
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  {logos.map((logo) => (
                    <div
                      key={logo.name}
                      className="relative opacity-60"
                      style={{ width: logo.width, height: logo.height }}
                    >
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        fill
                        sizes="80px"
                        className="object-contain dark:invert"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right side - Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="rounded-sm border border-border bg-card overflow-hidden shadow-sm">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-serif font-medium text-foreground mb-2">
                      Demo Booked!
                    </h3>
                    <p className="text-muted-foreground mb-2">
                      Your demo has been scheduled for
                    </p>
                    <p className="text-lg font-medium text-foreground mb-4">
                      {selectedSlot &&
                        format(
                          parseISO(selectedSlot.start),
                          "EEEE, MMMM d, yyyy 'at' HH:mm"
                        )}
                    </p>
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      <span>
                        Confirmation sent to{" "}
                        <span className="font-medium text-foreground">
                          {formData.email}
                        </span>
                      </span>
                    </div>
                  </motion.div>
                ) : fallbackSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-serif font-medium text-foreground mb-2">
                      Thanks for Your Interest!
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      We&apos;ll reach out within 24 hours to schedule your personalized demo.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      <span>
                        Confirmation sent to{" "}
                        <span className="font-medium text-foreground">
                          {fallbackFormData.email}
                        </span>
                      </span>
                    </div>
                  </motion.div>
                ) : useFallbackForm ? (
                  <>
                    {/* Fallback Form Header */}
                    <div className="px-6 py-4 bg-secondary/50 border-b border-border">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-primary" />
                        <div>
                          <h2 className="font-semibold text-foreground">
                            Request a Demo
                          </h2>
                          <p className="text-xs text-muted-foreground">
                            We&apos;ll contact you to schedule
                          </p>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleFallbackSubmit} className="p-6 space-y-4">
                      {error && (
                        <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-sm text-sm text-destructive">
                          {error}
                        </div>
                      )}

                      <div>
                        <Label htmlFor="fallback-email" className="text-xs">
                          Work email
                        </Label>
                        <Input
                          id="fallback-email"
                          type="email"
                          placeholder="you@company.com"
                          value={fallbackFormData.email}
                          onChange={(e) =>
                            setFallbackFormData({
                              ...fallbackFormData,
                              email: e.target.value,
                            })
                          }
                          className="mt-1 rounded-sm h-9"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="fallback-website" className="text-xs">
                          Website
                        </Label>
                        <Input
                          id="fallback-website"
                          type="text"
                          placeholder="yourstore.com"
                          value={fallbackFormData.website}
                          onChange={(e) =>
                            setFallbackFormData({
                              ...fallbackFormData,
                              website: e.target.value,
                            })
                          }
                          className="mt-1 rounded-sm h-9"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="fallback-tickets" className="text-xs">
                          Monthly support tickets
                        </Label>
                        <Input
                          id="fallback-tickets"
                          type="number"
                          placeholder="500"
                          value={fallbackFormData.tickets_per_month}
                          onChange={(e) =>
                            setFallbackFormData({
                              ...fallbackFormData,
                              tickets_per_month: e.target.value,
                            })
                          }
                          className="mt-1 rounded-sm h-9"
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full h-10"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Request Demo
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>

                      <p className="text-[10px] text-muted-foreground text-center pt-1">
                        By submitting, you agree to our{" "}
                        <Link
                          href="/privacy"
                          className="underline hover:text-foreground"
                        >
                          Privacy Policy
                        </Link>
                      </p>
                    </form>
                  </>
                ) : (
                  <>
                    {/* Form Header */}
                    <div className="px-6 py-4 bg-secondary/50 border-b border-border">
                      <div className="flex items-center gap-3">
                        <CalendarDays className="w-5 h-5 text-primary" />
                        <div>
                          <h2 className="font-semibold text-foreground">
                            Book Your Demo
                          </h2>
                          <p className="text-xs text-muted-foreground">
                            30 minutes • Free consultation
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Step Indicator */}
                    <div className="px-6 pt-4 pb-2">
                      <div className="flex items-center justify-center gap-3">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors",
                              step >= 1
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {step > 1 ? <Check className="w-3.5 h-3.5" /> : "1"}
                          </div>
                          <span
                            className={cn(
                              "text-xs font-medium",
                              step >= 1
                                ? "text-foreground"
                                : "text-muted-foreground"
                            )}
                          >
                            Time
                          </span>
                        </div>
                        <div className="w-6 h-px bg-border" />
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors",
                              step === 2
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            2
                          </div>
                          <span
                            className={cn(
                              "text-xs font-medium",
                              step === 2
                                ? "text-foreground"
                                : "text-muted-foreground"
                            )}
                          >
                            Details
                          </span>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6">
                      <div className="min-h-[340px]">
                        <AnimatePresence mode="wait">
                          {step === 1 ? (
                            <motion.div
                              key="step1"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 20 }}
                              transition={{ duration: 0.2 }}
                              className="space-y-4"
                            >
                              {isLoadingSlots ? (
                                <div className="flex flex-col items-center justify-center py-12">
                                  <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
                                  <p className="text-muted-foreground">
                                    Loading available times...
                                  </p>
                                </div>
                              ) : error ? (
                                <div className="text-center py-12">
                                  <p className="text-muted-foreground mb-4">
                                    {error}
                                  </p>
                                  <Button
                                    variant="outline"
                                    onClick={fetchAvailability}
                                  >
                                    Try Again
                                  </Button>
                                </div>
                              ) : availableSlots.length === 0 ? (
                                <div className="text-center py-12">
                                  <p className="text-muted-foreground mb-4">
                                    No available times found.
                                  </p>
                                  <Button
                                    variant="outline"
                                    onClick={fetchAvailability}
                                  >
                                    Try Again
                                  </Button>
                                </div>
                              ) : (
                                <>
                                  <div className="flex flex-col sm:flex-row gap-4">
                                    {/* Calendar */}
                                    <div className="flex-shrink-0 flex justify-center sm:justify-start">
                                      <Calendar
                                        mode="single"
                                        selected={selectedDate}
                                        onSelect={handleDateSelect}
                                        disabled={disabledDays}
                                        className="rounded-sm border-0"
                                      />
                                    </div>

                                    {/* Time Slots */}
                                    <div className="flex-1 min-w-0">
                                      <Label className="text-sm font-medium">
                                        {selectedDate
                                          ? `Times for ${format(selectedDate, "MMM d")}`
                                          : "Select a date"}
                                      </Label>
                                      <div className="mt-2 grid grid-cols-2 sm:grid-cols-1 gap-1.5 max-h-[220px] overflow-y-auto">
                                        {selectedDate &&
                                        slotsForSelectedDate.length > 0 ? (
                                          slotsForSelectedDate.map(
                                            (slot, index) => (
                                              <button
                                                key={index}
                                                type="button"
                                                onClick={() =>
                                                  setSelectedSlot(slot)
                                                }
                                                className={cn(
                                                  "px-3 py-2 text-sm font-medium rounded-sm border transition-colors text-left",
                                                  selectedSlot?.start ===
                                                    slot.start
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                                                )}
                                              >
                                                {format(
                                                  parseISO(slot.start),
                                                  "HH:mm"
                                                )}
                                              </button>
                                            )
                                          )
                                        ) : selectedDate ? (
                                          <p className="text-sm text-muted-foreground col-span-2">
                                            No times available
                                          </p>
                                        ) : (
                                          <p className="text-sm text-muted-foreground col-span-2">
                                            Select a date first
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <Button
                                    type="button"
                                    className="w-full"
                                    onClick={handleNextStep}
                                    disabled={!canProceedToStep2}
                                  >
                                    Continue
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                  </Button>
                                </>
                              )}
                            </motion.div>
                          ) : (
                            <motion.div
                              key="step2"
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              transition={{ duration: 0.2 }}
                              className="space-y-4"
                            >
                              <div className="grid grid-cols-2 gap-3">
                                <div>
                                  <Label htmlFor="linkedin-name" className="text-xs">
                                    Full name
                                  </Label>
                                  <Input
                                    id="linkedin-name"
                                    type="text"
                                    placeholder="John Smith"
                                    value={formData.name}
                                    onChange={(e) =>
                                      setFormData({
                                        ...formData,
                                        name: e.target.value,
                                      })
                                    }
                                    className="mt-1 rounded-sm h-9"
                                    required
                                  />
                                </div>

                                <div>
                                  <Label htmlFor="linkedin-company" className="text-xs">
                                    Company
                                  </Label>
                                  <Input
                                    id="linkedin-company"
                                    type="text"
                                    placeholder="Acme Inc"
                                    value={formData.company}
                                    onChange={(e) =>
                                      setFormData({
                                        ...formData,
                                        company: e.target.value,
                                      })
                                    }
                                    className="mt-1 rounded-sm h-9"
                                    required
                                  />
                                </div>
                              </div>

                              <div>
                                <Label htmlFor="linkedin-email" className="text-xs">
                                  Work email
                                </Label>
                                <Input
                                  id="linkedin-email"
                                  type="email"
                                  placeholder="john@company.com"
                                  value={formData.email}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      email: e.target.value,
                                    })
                                  }
                                  className={cn(
                                    "mt-1 rounded-sm h-9",
                                    formData.email &&
                                      !isValidEmail(formData.email) &&
                                      "border-destructive focus-visible:ring-destructive/50"
                                  )}
                                  required
                                />
                              </div>

                              <div>
                                <Label className="text-xs">
                                  Monthly ticket volume
                                </Label>
                                <Select
                                  value={formData.ticketVolume}
                                  onValueChange={(value) =>
                                    setFormData({
                                      ...formData,
                                      ticketVolume: value,
                                    })
                                  }
                                >
                                  <SelectTrigger className="mt-1 w-full rounded-sm h-9">
                                    <SelectValue placeholder="Select volume" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {ticketVolumeOptions.map((option) => (
                                      <SelectItem
                                        key={option.value}
                                        value={option.value}
                                      >
                                        {option.label} tickets/month
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="flex gap-2 pt-2">
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={handlePrevStep}
                                  className="flex-shrink-0 h-10"
                                  disabled={isSubmitting}
                                >
                                  <ArrowLeft className="mr-1 h-4 w-4" />
                                  Back
                                </Button>
                                <Button
                                  type="submit"
                                  className="flex-1 h-10"
                                  disabled={!canSubmit}
                                >
                                  {isSubmitting ? (
                                    <>
                                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                      Booking...
                                    </>
                                  ) : (
                                    <>
                                      Book Demo
                                      <ArrowRight className="ml-2 h-4 w-4" />
                                    </>
                                  )}
                                </Button>
                              </div>

                              <p className="text-[10px] text-muted-foreground text-center pt-1">
                                By submitting, you agree to our{" "}
                                <Link
                                  href="/privacy"
                                  className="underline hover:text-foreground"
                                >
                                  Privacy Policy
                                </Link>
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </form>
                  </>
                )}
              </div>

              {/* Trust Badges */}
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>SOC 2 Compliant</span>
                </div>
                <div className="w-px h-3 bg-border" />
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>GDPR Ready</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-xl sm:text-2xl font-serif text-foreground leading-relaxed">
              &ldquo;Wilmo has transformed how we handle customer support. We
              went from drowning in tickets to having AI handle 78% of inquiries
              automatically.&rdquo;
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-secondary flex items-center justify-center overflow-hidden">
                <Image
                  src="/assets/customers/viamaja-logo.svg"
                  alt="Viamaja"
                  width={28}
                  height={28}
                  className="object-contain dark:invert"
                />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-foreground">
                  Jacob Gram-Hansen
                </p>
                <p className="text-xs text-muted-foreground">CEO, Viamaja</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-8 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xs">
                  W
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Wilmo
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
              <Link href="mailto:hello@wilmo.ai" className="hover:text-foreground">
                hello@wilmo.ai
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
