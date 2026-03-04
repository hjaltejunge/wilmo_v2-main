"use client"

import { motion } from "framer-motion"
import { MessageCircle, Mail, Phone, Star, Check } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  ChatIllustration,
  EmailIllustration,
  PhoneIllustration,
  InstagramIllustration,
  FacebookIllustration,
  TrustpilotIllustration,
} from "./channel-illustrations"

type IconComponent = LucideIcon | React.ComponentType<{ className?: string }>

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

interface ChannelData {
  icon: IconComponent
  name: string
  subtitle?: string
  tagline: string
  description: string
  features: string[]
  comingSoon?: boolean
}

const channels: Record<string, ChannelData> = {
  email: {
    icon: Mail,
    name: "Email",
    tagline: "AI-drafted responses, human quality",
    description:
      "Wilmo reads incoming emails, understands context, pulls data from your systems, and drafts pixel-perfect responses. Your team reviews and sends, or Wilmo sends automatically.",
    features: [
      "Automatic email classification and routing",
      "Context-aware draft responses",
      "Thread-aware conversation memory",
      "Tone matching to your brand voice",
      "Attachment handling and generation",
      "Review-before-send or full autopilot",
    ],
  },
  chat: {
    icon: MessageCircle,
    name: "Live Chat",
    tagline: "Instant answers, happy customers",
    description:
      "Deploy an AI-powered chat widget on your storefront. Customers get instant, contextual responses about orders, products, and policies — without waiting in a queue.",
    features: [
      "Sub-second response times",
      "Embeddable widget for any storefront",
      "Custom branding and widget styling",
      "Proactive messaging triggers",
      "Visitor context and page awareness",
      "Seamless mobile experience",
    ],
  },
  phone: {
    icon: Phone,
    name: "Phone",
    tagline: "AI voice support that feels human",
    comingSoon: true,
    description:
      "Voice-based AI support that handles calls naturally. Customers speak, Wilmo listens, understands, and resolves — just like a human agent.",
    features: [
      "Natural language voice conversations",
      "Real-time speech recognition",
      "Seamless escalation to human agents",
    ],
  },
  instagram: {
    icon: InstagramIcon,
    name: "Instagram",
    tagline: "Support where your customers scroll",
    comingSoon: true,
    description:
      "Respond to DMs, comments, and story replies on Instagram automatically. Meet your customers on the platform they already use daily.",
    features: [
      "Direct message automation",
      "Comment response handling",
      "Story reply management",
    ],
  },
  facebook: {
    icon: FacebookIcon,
    name: "Facebook",
    tagline: "Instant support on the world's largest platform",
    comingSoon: true,
    description:
      "Handle Messenger conversations, page comments, and post replies with AI. Deliver fast, consistent support across Facebook.",
    features: [
      "Messenger conversation automation",
      "Page comment responses",
      "Post reply management",
    ],
  },
  trustpilot: {
    icon: Star,
    name: "Trustpilot",
    tagline: "Turn every review into a conversation",
    comingSoon: true,
    description:
      "Automatically respond to Trustpilot reviews with contextual, on-brand replies. Protect your reputation and show customers you care.",
    features: [
      "Automatic review responses",
      "Sentiment-aware tone matching",
      "Escalation for negative reviews",
    ],
  },
}

interface ChannelSectionProps {
  channel: keyof typeof channels
  /** Flip the layout so the image appears on the opposite side */
  reverse?: boolean
}

export function ChannelSection({ channel, reverse = false }: ChannelSectionProps) {
  const data = channels[channel]
  const Icon = data.icon
  const isComingSoon = data.comingSoon

  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn(
          "grid lg:grid-cols-2 gap-12 lg:gap-16 items-center",
          reverse && "lg:[direction:rtl] lg:[&>*]:[direction:ltr]"
        )}>
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-4">
              <div className={cn(
                "w-12 h-12 rounded-sm flex items-center justify-center",
                isComingSoon ? "bg-primary/5" : "bg-primary/10"
              )}>
                <Icon className={cn(
                  "w-6 h-6",
                  isComingSoon ? "text-primary/60" : "text-primary"
                )} />
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
              {data.name}
            </h2>
            {data.subtitle && (
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {data.subtitle}
              </p>
            )}
            <p className="mt-2 text-sm font-medium text-primary">
              {data.tagline}
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {data.description}
            </p>

            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {data.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  {isComingSoon ? (
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-2 shrink-0" />
                  ) : (
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  )}
                  <span className={cn(
                    "text-sm",
                    isComingSoon ? "text-muted-foreground" : "text-foreground"
                  )}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={cn(
              "relative aspect-[4/3] rounded-sm",
              isComingSoon
                ? "border border-dashed border-border bg-muted/30"
                : "border border-border bg-muted/50"
            )}
          >
            {isComingSoon && (
              <span className="absolute top-3 right-3 z-10 text-xs font-medium text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-400/20">
                Coming Soon
              </span>
            )}
            {channel === "chat" && <ChatIllustration />}
            {channel === "email" && <EmailIllustration />}
            {channel === "phone" && <PhoneIllustration />}
            {channel === "instagram" && <InstagramIllustration />}
            {channel === "facebook" && <FacebookIllustration />}
            {channel === "trustpilot" && <TrustpilotIllustration />}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
