"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, ArrowRight, ArrowLeft, CalendarDays, Check, CheckCircle2, Mail, Loader2 } from "lucide-react"
import { format, isSameDay, parseISO, startOfDay } from "date-fns"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { MeetingAvailabilityResponse } from "@/backend/meetings/schemas"
import { identifyHubSpotContact } from "@/lib/hubspot"

interface BookDemoCTAProps {
  title?: string
  description?: string
  className?: string
  meetingSlug?: string
}

const ticketVolumeOptions = [
  { value: "0-500", label: "0 - 500" },
  { value: "500-2000", label: "500 - 2,000" },
  { value: "2000-5000", label: "2,000 - 5,000" },
  { value: "5000-10000", label: "5,000 - 10,000" },
  { value: "10000+", label: "10,000+" },
]

const DEFAULT_MEETING_SLUG = "hjalte-junge"

/** Direct HubSpot meeting URL for fallback when API fails. */
const HUBSPOT_MEETING_URL = "https://meetings-eu1.hubspot.com/hjalte-junge"

type AvailableSlot = {
  start: string
  duration: number
}

export function BookDemoCTA({
  title = "Ready to transform your support?",
  description = "Get a personalized walkthrough of Wilmo tailored to your business. Our team will show you exactly how AI can automate your customer support.",
  className = "",
  meetingSlug = DEFAULT_MEETING_SLUG,
}: BookDemoCTAProps) {
  const [step, setStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoadingSlots, setIsLoadingSlots] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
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
        `/api/meetings/${encodeURIComponent(meetingSlug)}/availability?timezone=${encodeURIComponent(timezone)}`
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
  }, [meetingSlug, timezone])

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
      
      const response = await fetch(`/api/meetings/${encodeURIComponent(meetingSlug)}/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email: formData.email,
          startTime: selectedSlot.start,
          duration: selectedSlot.duration * 60000,
          timezone,
          company: formData.company,
        }),
      })
      
      const result = await response.json()
      
      if (!response.ok || result.error) {
        throw new Error(result.message || "Failed to book meeting")
      }
      
      // Identify the contact in HubSpot for tracking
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
    return availableDates.some(availableDate => isSameDay(availableDate, date))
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
    <section className={`py-24 lg:py-32 border-t border-border ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-medium text-primary uppercase tracking-wider">Book a Demo</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground text-balance">
              {title}
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: CalendarDays, text: "30-minute personalized demo" },
                { icon: Clock, text: "See results in your first week" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-sm border border-border bg-card overflow-hidden">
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
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span>A confirmation email has been sent to <span className="font-medium text-foreground">{formData.email}</span></span>
                  </div>
                </motion.div>
              ) : (
                <>
                  {/* Step Header */}
                  <div className="px-8 pt-6 pb-4 border-b border-border">
                    <div className="flex items-center justify-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                          step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        )}>
                          {step > 1 ? <Check className="w-4 h-4" /> : "1"}
                        </div>
                        <span className={cn(
                          "text-sm font-medium",
                          step >= 1 ? "text-foreground" : "text-muted-foreground"
                        )}>Date & Time</span>
                      </div>
                      <div className="w-8 h-px bg-border" />
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                          step === 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        )}>
                          2
                        </div>
                        <span className={cn(
                          "text-sm font-medium",
                          step === 2 ? "text-foreground" : "text-muted-foreground"
                        )}>Your Details</span>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="p-8">
                    <div className="min-h-[360px]">
                    {error && (
                      <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-sm text-sm">
                        <p className="text-destructive">{error}</p>
                        <a
                          href={HUBSPOT_MEETING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-block text-primary font-medium hover:underline"
                        >
                          Book directly on calendar →
                        </a>
                      </div>
                    )}
                    <AnimatePresence mode="wait">
                      {step === 1 ? (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-5"
                        >
                          {isLoadingSlots ? (
                            <div className="flex flex-col items-center justify-center py-12">
                              <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
                              <p className="text-muted-foreground">Loading available times...</p>
                            </div>
                          ) : availableSlots.length === 0 ? (
                            <div className="space-y-4">
                              <p className="text-sm text-muted-foreground text-center">
                                Select a time below to book your demo:
                              </p>
                              <div className="w-full min-h-[500px] rounded-sm border border-border overflow-hidden bg-muted/30">
                                <iframe
                                  src={HUBSPOT_MEETING_URL}
                                  title="Book a demo with Wilmo"
                                  className="w-full h-[500px] border-0"
                                />
                              </div>
                              <div className="flex justify-center">
                                <Button variant="outline" size="sm" onClick={fetchAvailability}>
                                  Refresh availability
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <>
                              {/* Desktop: Custom calendar and time slots */}
                              <div className="flex flex-col sm:flex-row gap-6">
                                {/* Calendar */}
                                <div className="flex-shrink-0 flex justify-start">
                                  <Calendar
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={handleDateSelect}
                                    disabled={disabledDays}
                                  />
                                </div>

                                {/* Time Slots */}
                                <div className="flex-1 min-w-0">
                                  <Label className="text-base font-medium">
                                    {selectedDate ? `Available times for ${format(selectedDate, "MMM d")}` : "Select a date first"}
                                  </Label>
                                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-1 gap-2 max-h-[240px] overflow-y-auto">
                                    {selectedDate && slotsForSelectedDate.length > 0 ? (
                                      slotsForSelectedDate.map((slot, index) => (
                                        <button
                                          key={index}
                                          type="button"
                                          onClick={() => setSelectedSlot(slot)}
                                          className={cn(
                                            "px-4 py-2.5 text-sm font-medium rounded-sm border transition-colors text-left",
                                            selectedSlot?.start === slot.start
                                              ? "bg-primary text-primary-foreground border-primary"
                                              : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                                          )}
                                        >
                                          {format(parseISO(slot.start), "HH:mm")}
                                        </button>
                                      ))
                                    ) : selectedDate ? (
                                      <p className="text-sm text-muted-foreground col-span-2">No times available for this date</p>
                                    ) : (
                                      <p className="text-sm text-muted-foreground col-span-2">Select a date to see available times</p>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Next Button */}
                              <Button
                                type="button"
                                className="w-full"
                                onClick={handleNextStep}
                                disabled={!canProceedToStep2}
                              >
                                Continue to details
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
                          className="space-y-5"
                        >
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="cta-name">Full name</Label>
                              <Input
                                id="cta-name"
                                type="text"
                                placeholder="John Smith"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="mt-1.5 rounded-sm"
                                required
                              />
                            </div>

                            <div>
                              <Label htmlFor="cta-company">Company name</Label>
                              <Input
                                id="cta-company"
                                type="text"
                                placeholder="Acme Inc"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                className="mt-1.5 rounded-sm"
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="cta-email">Work email</Label>
                            <Input
                              id="cta-email"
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

                          {/* Action Buttons */}
                          <div className="flex gap-3">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={handlePrevStep}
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
                                  Book Demo
                                  <ArrowRight className="ml-2 h-4 w-4" />
                                </>
                              )}
                            </Button>
                          </div>

                          <p className="text-xs text-muted-foreground text-center">
                            By submitting, you agree to our Privacy Policy and Terms of Service.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
