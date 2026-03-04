"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { 
  TrendingDown, 
  Sparkles, 
  Users, 
  Calendar, 
  Trophy,
  CalendarDays,
  Clock,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Mail,
  Loader2
} from "lucide-react"
import { format, isSameDay, parseISO, startOfDay } from "date-fns"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Calculations, CalculatorData, Currency, formatCurrency } from "./types"
import type { MeetingAvailabilityResponse } from "@/backend/meetings/schemas"
import { identifyHubSpotContact } from "@/lib/hubspot"
import type { FunnelVariant } from "./variants"

interface SavingsStepProps {
  calculations: Calculations
  userData: CalculatorData
  currency: Currency
  variant: FunnelVariant
}

type AvailableSlot = {
  start: string
  duration: number
}

const ticketVolumeOptions = [
  { value: "0-500", label: "0 - 500" },
  { value: "500-2000", label: "500 - 2,000" },
  { value: "2000-10000", label: "2,000 - 10,000" },
  { value: "10000+", label: "10,000+" },
]

const DEFAULT_MEETING_SLUG = process.env.NEXT_PUBLIC_DEFAULT_MEETING_SLUG || "villads-leth"

export function SavingsStep({ calculations, userData, currency, variant }: SavingsStepProps) {
  const savingsPercentage = Math.round(
    ((calculations.currentTotalCostEUR - calculations.newTotalCostEUR) / calculations.currentTotalCostEUR) * 100
  )

  const [bookingStep, setBookingStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoadingSlots, setIsLoadingSlots] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: userData.name,
    email: userData.email,
    company: userData.company,
    ticketVolume: "",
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
      
      if (!response.ok) {
        throw new Error("Failed to fetch availability")
      }
      
      const data: MeetingAvailabilityResponse = await response.json()
      
      if (data.slots && data.slots.length > 0) {
        setAvailableSlots(data.slots)
        
        const uniqueDates = Array.from(
          new Set(data.slots.map(slot => startOfDay(parseISO(slot.start)).toISOString()))
        ).map(dateStr => new Date(dateStr))
        
        setAvailableDates(uniqueDates)
      } else {
        setAvailableSlots([])
        setAvailableDates([])
      }
    } catch (err) {
      console.error("Error fetching availability:", err)
      setError("Unable to load available times. Please try again later.")
    } finally {
      setIsLoadingSlots(false)
    }
  }, [timezone])

  useEffect(() => {
    fetchAvailability()
  }, [fetchAvailability])

  const slotsForSelectedDate = selectedDate
    ? availableSlots.filter(slot => isSameDay(parseISO(slot.start), selectedDate))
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
      
      const response = await fetch(`/api/meetings/${encodeURIComponent(DEFAULT_MEETING_SLUG)}/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email: formData.email,
          startTime: selectedSlot.start,
          duration: selectedSlot.duration * 60000,
          timezone,
        }),
      })
      
      const result = await response.json()
      
      if (!response.ok || result.error) {
        throw new Error(result.message || "Failed to book meeting")
      }
      
      identifyHubSpotContact({
        email: formData.email,
        firstname: firstName,
        lastname: lastName,
        company: formData.company,
      })
      
      setIsSubmitted(true)
    } catch (err) {
      console.error("Error booking meeting:", err)
      setError(err instanceof Error ? err.message : "Failed to book meeting. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const canProceedToStep2 = selectedDate && selectedSlot
  const canSubmit = formData.ticketVolume && !isSubmitting

  const isDateAvailable = (date: Date) => {
    return availableDates.some(availableDate => isSameDay(availableDate, date))
  }

  const disabledDays = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (date < today) return true
    return !isDateAvailable(date)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-primary/5 to-primary/10">
      <div className="flex-1 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/20 text-primary text-sm font-medium rounded-sm mb-4">
              <Trophy className="w-4 h-4" />
              {variant.page4.stepLabel}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground">
              {variant.page4.headline}{" "}
              <span className="text-primary">{variant.page4.headlineHighlight}</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {variant.page4.subheadline}
            </p>
          </motion.div>

          {/* Main Savings Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
            className="bg-card border-2 border-primary rounded-sm overflow-hidden mb-8 shadow-lg shadow-primary/10"
          >
            {/* Hero Savings Number - Annual First */}
            <div className="p-8 lg:p-12 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6"
                >
                  <Sparkles className="w-10 h-10 text-primary" />
                </motion.div>

                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  {variant.page4.savingsLabel}
                </p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-6xl lg:text-7xl font-bold text-primary"
                >
                  {formatCurrency(calculations.annualSavingsEUR, currency)}
                </motion.p>
                
                <div className="mt-4 flex items-center justify-center gap-2">
                  <TrendingDown className="w-5 h-5 text-primary" />
                  <span className="text-xl font-semibold text-primary">
                    {savingsPercentage}% reduction in costs
                  </span>
                </div>

                {/* Monthly Savings Below */}
                <div className="mt-6 pt-6 border-t border-primary/20">
                  <div className="flex items-center justify-center gap-3">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                    <div className="text-center">
                      <span className="text-muted-foreground">Monthly savings: </span>
                      <span className="text-2xl font-bold text-foreground">{formatCurrency(calculations.totalSavingsEUR, currency)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Demo Booking Form - Right After Savings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-sm overflow-hidden mb-8"
            data-booking-form
          >
            <div className="p-6 bg-gradient-to-r from-primary/10 to-transparent border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                  <CalendarDays className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{variant.page4.bookingTitle}</h3>
                  <p className="text-sm text-muted-foreground">
                    {variant.page4.bookingSubtitle}
                  </p>
                </div>
              </div>
            </div>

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
                  {selectedSlot && format(parseISO(selectedSlot.start), "EEEE, MMMM d, yyyy 'at' HH:mm")}
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
                  <Mail className="w-4 h-4" />
                  <span>A confirmation email has been sent to <span className="font-medium text-foreground">{formData.email}</span></span>
                </div>
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-sm">
                  <Sparkles className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="text-foreground font-medium">
                    Potential annual savings: <span className="text-primary">{formatCurrency(calculations.annualSavingsEUR, currency)}</span>
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    We&apos;ll show you exactly how to achieve this in your demo
                  </p>
                </div>
              </motion.div>
            ) : (
              <>
                {/* Step Header */}
                <div className="px-6 py-4 border-b border-border">
                  <div className="flex items-center justify-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                        bookingStep >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      )}>
                        {bookingStep > 1 ? <Check className="w-4 h-4" /> : "1"}
                      </div>
                      <span className={cn(
                        "text-sm font-medium",
                        bookingStep >= 1 ? "text-foreground" : "text-muted-foreground"
                      )}>Date & Time</span>
                    </div>
                    <div className="w-8 h-px bg-border" />
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                        bookingStep === 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      )}>
                        2
                      </div>
                      <span className={cn(
                        "text-sm font-medium",
                        bookingStep === 2 ? "text-foreground" : "text-muted-foreground"
                      )}>Confirm</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                  {bookingStep === 1 ? (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-5"
                    >
                      {isLoadingSlots ? (
                        <div className="flex flex-col items-center justify-center py-12">
                          <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
                          <p className="text-muted-foreground">Loading available times...</p>
                        </div>
                      ) : error || availableSlots.length === 0 ? (
                        <div className="text-center py-8">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                            <CalendarDays className="w-6 h-6 text-primary" />
                          </div>
                          <h4 className="text-lg font-semibold text-foreground mb-2">
                            Book directly with us
                          </h4>
                          <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                            Choose a time that works for you to see how Wilmo can save your team {formatCurrency(calculations.annualSavingsEUR, currency)} per year.
                          </p>
                          <div className="space-y-3">
                            <Button asChild className="w-full">
                              <a 
                                href="https://meetings.hubspot.com/villads-leth/wilmo-demo"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <CalendarDays className="mr-2 h-4 w-4" />
                                Schedule a Demo
                              </a>
                            </Button>
                            <p className="text-xs text-muted-foreground">
                              Or email us at <a href="mailto:hello@wilmo.ai" className="text-primary hover:underline">hello@wilmo.ai</a>
                            </p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-col sm:flex-row gap-6">
                            <div className="flex-shrink-0 flex justify-start">
                              <CalendarComponent
                                mode="single"
                                selected={selectedDate}
                                onSelect={(date) => {
                                  setSelectedDate(date)
                                  setSelectedSlot(null)
                                }}
                                disabled={disabledDays}
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <Label className="text-base font-medium">
                                {selectedDate 
                                  ? `Available times for ${format(selectedDate, "MMM d")}`
                                  : "Select a date first"
                                }
                              </Label>
                              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[240px] overflow-y-auto">
                                {selectedDate && slotsForSelectedDate.length > 0 ? (
                                  slotsForSelectedDate.map((slot, index) => (
                                    <button
                                      key={index}
                                      type="button"
                                      onClick={() => setSelectedSlot(slot)}
                                      className={cn(
                                        "px-4 py-2.5 text-sm font-medium rounded-sm border transition-colors text-center",
                                        selectedSlot?.start === slot.start
                                          ? "bg-primary text-primary-foreground border-primary"
                                          : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                                      )}
                                    >
                                      {format(parseISO(slot.start), "HH:mm")}
                                    </button>
                                  ))
                                ) : selectedDate ? (
                                  <p className="text-sm text-muted-foreground col-span-3">
                                    No times available for this date
                                  </p>
                                ) : (
                                  <p className="text-sm text-muted-foreground col-span-3">
                                    Select a date to see available times
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>

                          <Button
                            type="button"
                            className="w-full"
                            onClick={() => setBookingStep(2)}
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
                      className="space-y-5"
                    >
                      <div className="p-4 bg-muted/50 rounded-sm">
                        <p className="text-sm font-medium text-foreground mb-2">Your information</p>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p><span className="font-medium">Name:</span> {formData.name}</p>
                          <p><span className="font-medium">Email:</span> {formData.email}</p>
                          <p><span className="font-medium">Company:</span> {formData.company}</p>
                        </div>
                      </div>

                      <div>
                        <Label>Monthly ticket volume</Label>
                        <Select
                          value={formData.ticketVolume}
                          onValueChange={(value) => setFormData({ ...formData, ticketVolume: value })}
                        >
                          <SelectTrigger className="mt-1.5 w-full rounded-sm">
                            <SelectValue placeholder="Select ticket volume" />
                          </SelectTrigger>
                          <SelectContent>
                            {ticketVolumeOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label} tickets/month
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="p-4 bg-primary/5 border border-primary/20 rounded-sm">
                        <div className="flex items-center gap-3">
                          <Clock className="w-5 h-5 text-primary" />
                          <div>
                            <p className="font-medium text-foreground">
                              {selectedSlot && format(parseISO(selectedSlot.start), "EEEE, MMMM d")}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {selectedSlot && format(parseISO(selectedSlot.start), "HH:mm")} • 30 minutes
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setBookingStep(1)}
                          className="flex-shrink-0"
                          disabled={isSubmitting}
                        >
                          <ArrowLeft className="mr-2 h-4 w-4" />
                          Back
                        </Button>
                        <Button
                          type="submit"
                          className="flex-1"
                          disabled={!canSubmit}
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Booking...
                            </>
                          ) : (
                            <>
                              Book My Demo
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </div>

                      <p className="text-xs text-muted-foreground text-center">
                        By booking, you agree to our Privacy Policy and Terms of Service.
                      </p>
                    </motion.div>
                  )}
                </form>
              </>
            )}
          </motion.div>

          {/* Savings Breakdown - After Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid sm:grid-cols-2 gap-4 mb-8"
          >
            {/* Staff Savings */}
            <div className="bg-card border border-border rounded-sm p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Staff cost reduction</p>
              <p className="text-2xl font-bold text-foreground">
                {formatCurrency(calculations.salarySavingsEUR, currency)}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {calculations.peopleSaved} positions saved monthly
              </p>
            </div>

            {/* Automation */}
            <div className="bg-card border border-border rounded-sm p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <TrendingDown className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Tickets automated</p>
              <p className="text-2xl font-bold text-foreground">
                {calculations.automationPercent}%
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                ~{Math.round(calculations.ticketCount * 0.8).toLocaleString()} tickets/month
              </p>
            </div>
          </motion.div>

          {/* Cost Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-card border border-border rounded-sm p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">Side-by-side comparison</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-sm font-medium text-muted-foreground pb-2 border-b border-border">
                <div></div>
                <div className="text-center">Current</div>
                <div className="text-center text-primary">With Wilmo</div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="text-sm text-foreground">Staff cost</div>
                <div className="text-center font-semibold text-destructive">
                  {formatCurrency(calculations.peopleCount * calculations.salaryPerEmployeeEUR, currency)}
                </div>
                <div className="text-center font-semibold text-primary">
                  {formatCurrency(calculations.peopleNeededWithWilmo * calculations.salaryPerEmployeeEUR, currency)}
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="text-sm text-foreground">Team size</div>
                <div className="text-center font-semibold">{calculations.peopleCount} people</div>
                <div className="text-center font-semibold text-primary">
                  {calculations.peopleNeededWithWilmo} people
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 items-center pt-2 border-t border-border">
                <div className="text-sm font-semibold text-foreground">Total monthly</div>
                <div className="text-center text-xl font-bold text-destructive">
                  {formatCurrency(calculations.currentTotalCostEUR, currency)}
                </div>
                <div className="text-center text-xl font-bold text-primary">
                  {formatCurrency(calculations.newTotalCostEUR, currency)}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Final CTA */}
          {!isSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-center pt-8"
            >
              <p className="text-lg text-muted-foreground mb-4">
                Ready to start saving{" "}
                <span className="font-semibold text-primary">
                  {formatCurrency(calculations.annualSavingsEUR, currency)}
                </span>{" "}
                per year?
              </p>
              <Button
                size="lg"
                className="min-w-[280px]"
                onClick={() => {
                  const bookingSection = document.querySelector('[data-booking-form]')
                  bookingSection?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <CalendarDays className="mr-2 h-5 w-5" />
                {variant.page4.finalCtaText}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
