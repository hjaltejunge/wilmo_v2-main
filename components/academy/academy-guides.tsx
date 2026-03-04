"use client"

import { motion } from "framer-motion"
import { Settings, User, ArrowRight, Mail, Reply, UserPlus, PenLine, Languages, Tag, Send } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { integrations } from "@/lib/integrations-data"
import { IntegrationIcon } from "@/components/integrations/integration-icon"

// Get all integrations that have guide content
const integrationGuides = integrations.filter((i) => i.guideContent !== null)

// Getting started guides (overview and account setup)
const gettingStartedGuides = [
  {
    slug: "features",
    name: "Wilmo Features",
    description: "Learn about all the powerful features Wilmo offers for AI customer support",
    category: "guide",
    icon: Settings,
    href: "/academy/features",
  },
  {
    slug: "account-setup",
    name: "Account Setup",
    description: "Get started with Wilmo by setting up your account and team",
    category: "guide",
    icon: User,
    href: "/academy/account-setup",
  },
]

// Wilmo feature guides (from old academy)
const wilmoFeatureGuides = [
  {
    slug: "inbox",
    name: "Create an Inbox",
    description: "Create an inbox to group and display tickets. Group tickets by status, priority, assignee, and more.",
    icon: Mail,
    href: "/academy/inbox",
  },
  {
    slug: "auto-reply",
    name: "Setup Auto Reply",
    description: "Automatically send a response when new customers contact you via email.",
    icon: Reply,
    href: "/academy/auto-reply",
  },
  {
    slug: "invite-team-member",
    name: "Invite Team Members",
    description: "Manage who has access to your team. Invite team members, resend invitations and more.",
    icon: UserPlus,
    href: "/academy/invite-team-member",
  },
  {
    slug: "signatures",
    name: "Setup Signatures",
    description: "Append a personal signature to emails you send to customers.",
    icon: PenLine,
    href: "/academy/signatures",
  },
  {
    slug: "translation",
    name: "Setup Translation",
    description: "Receive tickets in your preferred language. Target languages and personal translations.",
    icon: Languages,
    href: "/academy/translation",
  },
  {
    slug: "tags",
    name: "Tags",
    description: "Manage tags and backfill historical data with AI prompts for automated ticket classification.",
    icon: Tag,
    href: "/academy/tags",
  },
  {
    slug: "external-email",
    name: "External Email",
    description: "Send emails to customers directly from Wilmo without replying to an existing conversation.",
    icon: Send,
    href: "/academy/external-email",
  },
]

export function AcademyGuides() {
  return (
    <section className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Getting Started */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-foreground mb-6">Getting Started</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {gettingStartedGuides.map((guide, i) => (
              <motion.div
                key={guide.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                className="h-full"
              >
                <Link
                  href={guide.href}
                  className="group flex h-full p-6 rounded-sm border border-primary bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex items-start gap-4 w-full">
                    <div className="w-12 h-12 rounded-sm flex items-center justify-center shrink-0 bg-primary text-primary-foreground">
                      <guide.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium px-2 py-0.5 rounded-sm bg-primary/20 text-primary">
                          Guide
                        </span>
                      </div>
                      <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {guide.name}
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground flex-grow">{guide.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Wilmo Feature Guides */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-foreground mb-6">Wilmo Features</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Learn how to use Wilmo features to power your customer support.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wilmoFeatureGuides.map((guide, i) => (
              <motion.div
                key={guide.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="h-full"
              >
                <Link
                  href={guide.href}
                  className="group flex h-full p-6 rounded-sm border border-border bg-card hover:border-primary/30 hover:bg-secondary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4 w-full">
                    <div className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0 bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                      <guide.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 flex flex-col min-w-0">
                      <h4 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                        {guide.name}
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{guide.description}</p>
                      <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        Read guide
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Integration Guides - Same styling as integrations grid */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-6">Integration Setup Guides</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-sm overflow-hidden">
            {integrationGuides.map((integration, i) => (
              <motion.div
                key={integration.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.03 }}
                className="group relative bg-card hover:bg-secondary/30 transition-colors border-b border-r border-border"
              >
                <Link href={`/academy/${integration.guideContent}`} className="block p-5">
                  <div className="w-10 h-10 rounded-sm bg-card border border-border flex items-center justify-center mb-4 group-hover:border-primary/30 transition-colors overflow-hidden">
                    {integration.logo ? (
                      <Image
                        src={integration.logo}
                        alt={`${integration.name} logo`}
                        width={28}
                        height={28}
                        className="object-contain"
                      />
                    ) : (
                      <IntegrationIcon name={integration.iconName} className="w-5 h-5 text-primary" />
                    )}
                  </div>

                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {integration.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{integration.description}</p>

                  <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    View guide
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
