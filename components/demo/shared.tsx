'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Zap, MessageSquare, Sparkles, Mail } from 'lucide-react'
import type { EventData, ActivityEvent } from './types'
import { EventCard } from './event-cards'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { BRAND } from '@/lib/asset-paths'
import { sanitizeHtml } from '@/lib/utils'

// Browser Chrome wrapper - uses design system tokens
export function BrowserChrome({
  children,
  url = 'app.wilmo.ai'
}: {
  children: React.ReactNode
  url?: string
}) {
  return (
    <div className="rounded-sm border border-border bg-card shadow-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="px-3 py-1 rounded-sm bg-card text-xs text-muted-foreground font-mono border border-border">
            {url}
          </div>
        </div>
      </div>
      {children}
    </div>
  )
}

// Thinking indicator with pulse animation - uses brand primary color
export function GreenThinkingIndicator({
  onClick,
  isExpanded,
  duration = '1m 31s',
  isAutopilot = true,
}: {
  onClick: () => void
  isExpanded: boolean
  duration?: string
  isAutopilot?: boolean
}) {
  const [hasBeenClicked, setHasBeenClicked] = useState(false)

  const handleClick = () => {
    setHasBeenClicked(true)
    onClick()
  }

  // Only show pulse animation if hasn't been clicked
  const showPulse = !hasBeenClicked

  return (
    <div className="flex w-full justify-end">
      <button
        onClick={handleClick}
        className={`group flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2 transition-all ${
          isExpanded ? 'bg-secondary' : 'bg-muted hover:bg-secondary'
        }`}
      >
        <span className="text-xs text-muted-foreground">Thought for {duration}</span>
        <div className="relative">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
            <Zap className="h-3 w-3 text-white" />
          </div>
          {showPulse && (
            <span className="absolute -inset-1 animate-ping rounded-full bg-primary opacity-30" />
          )}
        </div>
        {isAutopilot && (
          <span className="text-xs font-medium text-primary">Autopilot</span>
        )}
        <ChevronRight className={`h-4 w-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </button>
    </div>
  )
}

// Activity Timeline Item
export function ActivityTimelineItem({
  icon: Icon,
  iconBg,
  title,
  subtitle,
  isLast = false,
  onClick,
  children,
  pulse = false,
}: {
  icon: React.ComponentType<{ className?: string }>
  iconBg?: string
  title: string
  subtitle?: string
  isLast?: boolean
  onClick?: () => void
  children?: React.ReactNode
  pulse?: boolean
}) {
  const [hasBeenClicked, setHasBeenClicked] = useState(false)

  const handleClick = () => {
    setHasBeenClicked(true)
    onClick?.()
  }

  // Only show pulse animation if pulse prop is true and hasn't been clicked
  const showPulse = pulse && !hasBeenClicked

  return (
    <div className={`relative ${onClick ? 'cursor-pointer' : ''}`} onClick={handleClick}>
      {/* Vertical line */}
      {!isLast && (
        <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-border" />
      )}
      <div className="flex gap-3">
        {/* Icon */}
        <div className="relative z-10 shrink-0">
          {iconBg ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-secondary flex items-center justify-center">
              <Icon className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
          )}
        </div>
        {/* Content */}
        <div className="flex-1 pb-4">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-foreground">{title}</p>
            {showPulse && (
              <div className="relative">
                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                  <Zap className="h-2.5 w-2.5 text-white" />
                </div>
                <span className="absolute -inset-1 animate-ping rounded-full bg-primary opacity-30" />
              </div>
            )}
          </div>
          {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  )
}

// Event Dialog - shows event details when clicking timeline items
export function EventDialog({
  isOpen,
  onClose,
  event,
}: {
  isOpen: boolean
  onClose: () => void
  event: EventData | null
}) {
  if (!isOpen || !event) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <EventCard event={event} />
      </motion.div>
    </motion.div>
  )
}

// Simple Step Card - for expanded view
export function SimpleStepCard({
  icon: Icon,
  iconBg,
  title,
  onClick,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  iconBg?: string
  title: string
  onClick?: () => void
  children?: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[50%] rounded-sm border border-border bg-card p-3 ${onClick ? 'cursor-pointer hover:border-primary/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {iconBg ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-secondary flex items-center justify-center">
              <Icon className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">{title}</p>
          {children}
        </div>
        {onClick && (
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        )}
      </div>
    </motion.div>
  )
}

// =============================================================================
// TYPED STEP CARDS - Pre-styled cards for specific event types
// =============================================================================

// Tracking Step Card - shows carrier, tracking number, and status
export function TrackingStepCard({
  carrier,
  trackingNumber,
  status,
  icon: Icon,
  onClick,
}: {
  carrier: string
  trackingNumber: string
  status: string
  icon?: React.ComponentType<{ className?: string }>
  onClick?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[85%] rounded-sm border border-border bg-card p-3 ${onClick ? 'cursor-pointer hover:border-primary/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {Icon ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">Tracking parcel</p>
          <p className="text-xs text-muted-foreground truncate">{carrier} • {status}</p>
          <p className="text-xs text-muted-foreground/70 font-mono">{trackingNumber}</p>
        </div>
        {onClick && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
      </div>
    </motion.div>
  )
}

// Order Step Card - shows order number, status, and total
export function OrderStepCard({
  orderNumber,
  status,
  total,
  icon: Icon,
  onClick,
}: {
  orderNumber: string
  status: string
  total?: string
  icon?: React.ComponentType<{ className?: string }>
  onClick?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[50%] rounded-sm border border-border bg-card p-3 ${onClick ? 'cursor-pointer hover:border-primary/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {Icon ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">Order {orderNumber}</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{status}</span>
            {total && <span className="text-xs text-muted-foreground/70">• {total}</span>}
          </div>
        </div>
        {onClick && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
      </div>
    </motion.div>
  )
}

// Customer Step Card - shows customer name, email, and order count
export function CustomerStepCard({
  name,
  email,
  orderCount,
  totalSpent,
  icon: Icon,
  onClick,
}: {
  name: string
  email: string
  orderCount?: number
  totalSpent?: string
  icon?: React.ComponentType<{ className?: string }>
  onClick?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[50%] rounded-sm border border-border bg-card p-3 ${onClick ? 'cursor-pointer hover:border-primary/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {Icon ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground truncate">{email}</p>
          {(orderCount !== undefined || totalSpent) && (
            <p className="text-xs text-muted-foreground/70">
              {orderCount !== undefined && `${orderCount} orders`}
              {orderCount !== undefined && totalSpent && ' • '}
              {totalSpent && totalSpent}
            </p>
          )}
        </div>
        {onClick && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
      </div>
    </motion.div>
  )
}

// Refund Step Card - shows refund amount and status
export function RefundStepCard({
  amount,
  orderNumber,
  status,
  icon: Icon,
  onClick,
}: {
  amount: string
  orderNumber: string
  status: string
  icon?: React.ComponentType<{ className?: string }>
  onClick?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[50%] rounded-sm border border-border bg-card p-3 ${onClick ? 'cursor-pointer hover:border-primary/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {Icon ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">Processing refund</p>
          <p className="text-xs text-muted-foreground">{amount} • {orderNumber}</p>
          <p className="text-xs text-muted-foreground/70">{status}</p>
        </div>
        {onClick && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
      </div>
    </motion.div>
  )
}

// Cancellation Step Card - shows order being cancelled
export function CancellationStepCard({
  orderNumber,
  refundAmount,
  icon: Icon,
  onClick,
}: {
  orderNumber: string
  refundAmount?: string
  icon?: React.ComponentType<{ className?: string }>
  onClick?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[50%] rounded-sm border border-border bg-card p-3 ${onClick ? 'cursor-pointer hover:border-primary/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {Icon ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">Cancelling order</p>
          <p className="text-xs text-muted-foreground">Order {orderNumber}</p>
          {refundAmount && <p className="text-xs text-muted-foreground/70">Refund: {refundAmount}</p>}
        </div>
        {onClick && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
      </div>
    </motion.div>
  )
}

// Return Step Card - shows return being created
export function ReturnStepCard({
  orderNumber,
  returnType,
  hasLabel,
  icon: Icon,
  onClick,
}: {
  orderNumber: string
  returnType: string
  hasLabel?: boolean
  icon?: React.ComponentType<{ className?: string }>
  onClick?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[50%] rounded-sm border border-border bg-card p-3 ${onClick ? 'cursor-pointer hover:border-primary/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {Icon ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">Creating return</p>
          <p className="text-xs text-muted-foreground">Order {orderNumber} • {returnType}</p>
          {hasLabel && <p className="text-xs text-muted-foreground/70">Return label generated</p>}
        </div>
        {onClick && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
      </div>
    </motion.div>
  )
}

// Generic Step Card - with label/value pairs
export function GenericStepCard({
  title,
  details,
  icon: Icon,
  onClick,
}: {
  title: string
  details: { label: string; value: string }[]
  icon?: React.ComponentType<{ className?: string }>
  onClick?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[50%] rounded-sm border border-border bg-card p-3 ${onClick ? 'cursor-pointer hover:border-primary/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {Icon ? (
            <Icon className="w-6 h-6" />
          ) : (
            <div className="w-6 h-6 rounded-sm bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">{title}</p>
          {details.slice(0, 2).map((detail, i) => (
            <p key={i} className="text-xs text-muted-foreground">
              {detail.label}: {detail.value}
            </p>
          ))}
        </div>
        {onClick && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
      </div>
    </motion.div>
  )
}

// =============================================================================
// TYPED STEP CARD RENDERER - Automatically selects the right card based on event type
// =============================================================================
export function TypedStepCard({
  event,
  onClick,
}: {
  event: {
    id: string
    title: string
    icon: React.ComponentType<{ className?: string }>
    iconBg?: boolean
    summary: string
    eventData: EventData
  }
  onClick?: () => void
}) {
  const { eventData, icon: Icon } = event

  // Select the appropriate card based on event type
  switch (eventData.type) {
    case 'tracking':
      return (
        <TrackingStepCard
          carrier={eventData.carrier || 'Unknown'}
          trackingNumber={eventData.trackingNumber || ''}
          status={eventData.trackingStatus?.replace(/_/g, ' ').toLowerCase() || 'Unknown'}
          icon={Icon}
          onClick={onClick}
        />
      )

    case 'order':
      return (
        <OrderStepCard
          orderNumber={eventData.orderNumber || ''}
          status={eventData.orderStatus || 'Unknown'}
          total={eventData.orderTotal}
          icon={Icon}
          onClick={onClick}
        />
      )

    case 'customer':
      return (
        <CustomerStepCard
          name={eventData.customerName || 'Unknown'}
          email={eventData.customerEmail || ''}
          orderCount={eventData.totalOrders}
          totalSpent={eventData.totalSpent}
          icon={Icon}
          onClick={onClick}
        />
      )

    default:
      // For generic events, use SimpleStepCard with summary
      return (
        <SimpleStepCard
          icon={Icon}
          iconBg={event.iconBg ? 'true' : undefined}
          title={event.title}
          onClick={onClick}
        >
          <p className="text-xs text-muted-foreground">{event.summary}</p>
        </SimpleStepCard>
      )
  }
}

// Customer Chat Bubble
export function CustomerBubble({
  message,
  name = 'Customer',
  timeAgo = '2m',
  variant = 'chat'
}: {
  message: { body: string }
  name?: string
  timeAgo?: string
  variant?: 'email' | 'chat'
}) {
  const isEmail = variant === 'email'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex w-full justify-start"
    >
      <div className="group flex min-w-0 max-w-[85%] flex-col items-start gap-1">
        <div className="ml-1 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
          {isEmail && <Mail className="h-3 w-3" />}
          <span>{name} {isEmail ? 'sent an email' : 'wrote'} {timeAgo} ago</span>
        </div>
        <div className="relative overflow-hidden rounded-sm px-4 py-3 shadow-sm bg-card border border-border">
          <div
            className="prose prose-sm max-w-none text-foreground"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(message.body) }}
          />
        </div>
      </div>
    </motion.div>
  )
}

// Agent Chat Bubble
export function AgentBubble({
  message,
  timeAgo = '1m',
  variant = 'chat'
}: {
  message: { body: string }
  timeAgo?: string
  variant?: 'email' | 'chat'
}) {
  const isEmail = variant === 'email'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex w-full justify-end"
    >
      <div className="group flex min-w-0 max-w-[85%] flex-col items-end gap-1">
        <span className="mr-1 text-[11px] font-medium text-muted-foreground">Wilmo replied {timeAgo} ago</span>
        <div className="relative rounded-sm border px-4 py-3 shadow-sm bg-primary/5 border-primary/20">
          <div
            className="prose prose-sm max-w-none text-foreground"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(message.body) }}
          />
        </div>
      </div>
    </motion.div>
  )
}

// Draft Email Composer - for email approval flows
export function DraftEmailComposer({
  toEmail,
  draftContent,
  language = 'English',
  onSend,
}: {
  toEmail: string
  draftContent: string
  language?: string
  onSend?: () => void
}) {
  // Convert HTML to plain text for editing
  const initialText = draftContent
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p><p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .trim()

  const [editableContent, setEditableContent] = useState(initialText)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea to fit content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [editableContent])

  return (
    <div className="rounded-sm border border-border bg-card overflow-hidden">
      {/* Email header */}
      <div className="px-4 py-2 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">To</span>
          <span className="px-2 py-0.5 bg-secondary rounded-sm text-foreground">{toEmail}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Cc</span>
          <span>Bcc</span>
        </div>
      </div>

      {/* Email content */}
      <div className="p-4">
        <textarea
          ref={textareaRef}
          value={editableContent}
          onChange={(e) => setEditableContent(e.target.value)}
          className="w-full min-h-[150px] text-sm text-foreground resize-none border-0 focus:outline-none focus:ring-0 bg-transparent"
          placeholder="Type your message..."
        />
      </div>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <span>🌐</span>
          <span>{language}</span>
        </div>
        <Button size="sm" onClick={onSend}>
          Send Email
        </Button>
      </div>
    </div>
  )
}

// Draft Chat Composer - for chat approval flows (handover scenarios)
export function DraftChatComposer({
  draftContent,
  onSend,
}: {
  draftContent: string
  onSend?: () => void
}) {
  // Convert HTML to plain text for editing
  const initialText = draftContent
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p><p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .trim()

  const [editableContent, setEditableContent] = useState(initialText)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea to fit content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [editableContent])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <div className="flex w-full flex-col gap-1">
        <span className="ml-1 text-[11px] font-medium text-muted-foreground">Draft reply</span>
        <div className="w-full rounded-sm border border-border bg-card shadow-sm overflow-hidden">
          {/* Chat content */}
          <div className="p-3">
            <textarea
              ref={textareaRef}
              value={editableContent}
              onChange={(e) => setEditableContent(e.target.value)}
              className="w-full min-h-[80px] text-sm text-foreground resize-none border-0 focus:outline-none focus:ring-0 bg-transparent"
              placeholder="Type your message..."
            />
          </div>
          {/* Footer with send button */}
          <div className="px-3 py-2 border-t border-border flex justify-end">
            <Button size="sm" onClick={onSend}>
              Send Message
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Approval Card - for email approval flows
export function ApprovalCard({
  title,
  awaitingStatus = 'Awaiting approval',
  ticketNumber,
  ticketSubject,
  fieldsUpdated,
  onApprove,
  onReject,
}: {
  title: string
  awaitingStatus?: string
  ticketNumber?: string
  ticketSubject?: string
  fieldsUpdated?: string[]
  onApprove?: () => void
  onReject?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-sm border border-border bg-card overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-sm bg-card w-6 h-6 overflow-hidden">
            <Image
              src={BRAND.logo}
              alt="Wilmo"
              width={20}
              height={20}
              className="object-contain"
            />
          </div>
          <span className="text-sm font-medium text-foreground">{title}</span>
        </div>
        <div className="flex items-center gap-1.5 text-primary">
          <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <span className="text-xs font-medium">{awaitingStatus}</span>
        </div>
      </div>

      {/* Ticket Info */}
      {ticketNumber && (
        <div className="mx-4 mb-3 rounded-sm border border-border bg-secondary/50 p-3">
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-foreground">Update Ticket #{ticketNumber}</span>
          </div>
          {ticketSubject && (
            <p className="text-xs text-muted-foreground mb-1">Re: {ticketSubject}</p>
          )}
          {fieldsUpdated && fieldsUpdated.length > 0 && (
            <p className="text-xs text-muted-foreground/70">{fieldsUpdated.join(', ')}</p>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="px-4 py-3 border-t border-border bg-secondary/30 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">This action requires your approval</span>
        <div className="flex items-center gap-2">
          <button
            onClick={onReject}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-foreground bg-card border border-border rounded-sm hover:bg-secondary transition-colors"
          >
            Reject
          </button>
          <button
            onClick={onApprove}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-sm hover:bg-primary/90 transition-colors"
          >
            Approve
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// Activity Panel - side panel showing timeline
// On mobile: full-width overlay
// On desktop (md+): 320px side panel
export function ActivityPanel({
  isOpen,
  onClose,
  events,
  onEventClick,
  duration = '97s',
}: {
  isOpen: boolean
  onClose: () => void
  events: ActivityEvent[]
  onEventClick?: (event: ActivityEvent) => void
  duration?: string
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Mobile: Full-width overlay */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="md:hidden absolute inset-0 z-50 bg-card overflow-hidden"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">Activity</span>
                  <span className="text-sm text-muted-foreground">· {duration}</span>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close activity panel"
                  className="p-1 rounded-sm hover:bg-secondary"
                >
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-4">
                {/* Thinking Process Header */}
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Thinking Process
                  </span>
                </div>

                {/* Timeline */}
                <div className="space-y-0">
                  {events.map((event, i) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <ActivityTimelineItem
                        icon={event.icon}
                        iconBg={event.iconBg ? 'true' : undefined}
                        title={event.title}
                        subtitle={event.subtitle}
                        isLast={i === events.length - 1}
                        onClick={onEventClick ? () => onEventClick(event) : undefined}
                        pulse={event.pulse}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Desktop: 320px side panel */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="hidden md:block shrink-0 border-l border-border bg-card overflow-hidden"
          >
            <div className="w-[320px] h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">Activity</span>
                  <span className="text-sm text-muted-foreground">· {duration}</span>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close activity panel"
                  className="p-1 rounded-sm hover:bg-secondary"
                >
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-4">
                {/* Thinking Process Header */}
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Thinking Process
                  </span>
                </div>

                {/* Timeline */}
                <div className="space-y-0">
                  {events.map((event, i) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <ActivityTimelineItem
                        icon={event.icon}
                        iconBg={event.iconBg ? 'true' : undefined}
                        title={event.title}
                        subtitle={event.subtitle}
                        isLast={i === events.length - 1}
                        onClick={onEventClick ? () => onEventClick(event) : undefined}
                        pulse={event.pulse}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
