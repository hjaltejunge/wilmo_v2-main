'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { EventData, ActivityEvent } from './types'
import { ShopifyIcon, WilmoIcon, ReversioIcon } from './event-cards'
import {
  GreenThinkingIndicator,
  CustomerBubble,
  AgentBubble,
  DraftEmailComposer,
  ActivityPanel,
  EventDialog,
  ApprovalCard,
  TypedStepCard,
} from './shared'

// Default scenario data for refund inquiry
const DEFAULT_SCENARIO = {
  customer: {
    name: 'Isabella',
    email: 'isabella.moller@gmail.com',
    message: '<p>Hey,</p><p>I wanted to hear when I will receive my money on my account?</p><p>Thanks in advance</p><p>Hugs, Isabella.</p>',
  },
  ticket: {
    number: '52847',
    subject: 'Re: Din reklamation er godkendt',
  },
  draftResponse: '<p>Hi Isabella,</p><p>Thank you for reaching out.</p><p>I have checked your order #VDK497242 and we have not yet processed a refund on it.</p><p>Your claim has been approved and is currently with our refund department for further processing. Once the case is completed, we will refund the amount to the payment method you used for the purchase. When the refund is processed, you will receive an email, and the money will typically be in your account within a few business days, depending on your bank.</p><p>Have a great day!</p>',
  activityEvents: [
    {
      id: 'search-customer',
      title: 'Searching customers',
      subtitle: 'isabella.moller@gmail.com',
      icon: ShopifyIcon,
      iconBg: true,
      eventData: {
        title: 'Searching customers',
        type: 'customer' as const,
        details: [
          { label: 'Query', value: 'isabella.moller@gmail.com' },
          { label: 'Results', value: '1 customer found' },
        ],
        customerName: 'Isabella Møller',
        customerEmail: 'isabella.moller@gmail.com',
        customerAddress: 'Vesterbrogade 42, 1620 København V',
        totalOrders: 2,
        totalSpent: '€312.00',
      },
    },
    {
      id: 'search-orders',
      title: 'Searching orders',
      subtitle: 'VDK497242',
      icon: ShopifyIcon,
      iconBg: true,
      eventData: {
        title: 'Searching orders',
        type: 'order' as const,
        details: [],
        orderNumber: '#VDK497242',
        orderStatus: 'Paid',
        fulfillmentStatus: 'Fulfilled',
        customerEmail: 'isabella.moller@gmail.com',
        orderDate: 'Dec 15, 2025',
        orderTotal: '€156.00',
      },
    },
    {
      id: 'search-returns',
      title: 'Searching returns',
      subtitle: 'isabella.moller@gmail.com',
      icon: ReversioIcon,
      iconBg: true,
      eventData: {
        title: 'Searching returns',
        type: 'generic' as const,
        details: [
          { label: 'System', value: 'Reversio' },
          { label: 'Query', value: 'isabella.moller@gmail.com' },
          { label: 'Results', value: '1 return found - pending refund' },
        ],
      },
    },
    {
      id: 'open-ticket',
      title: 'Opening previous ticket',
      subtitle: '#52310 - Din reklamation er godkendt',
      icon: WilmoIcon,
      iconBg: true,
      eventData: {
        title: 'Opening previous ticket',
        type: 'ticket' as const,
        details: [
          { label: 'Ticket', value: '#52310' },
          { label: 'Subject', value: 'Din reklamation er godkendt' },
          { label: 'Status', value: 'Resolved' },
        ],
        ticketNumber: '#52310',
        ticketSubject: 'Din reklamation er godkendt',
        ticketStatus: 'Resolved',
        ticketCreated: 'Jan 5, 2026',
      },
    },
    {
      id: 'draft-message',
      title: 'Drafting message',
      subtitle: 'Reply to isabella.moller@gmail.com',
      icon: WilmoIcon,
      iconBg: true,
      pulse: true,
      eventData: {
        title: 'Drafting message',
        type: 'generic' as const,
        details: [
          { label: 'To', value: 'isabella.moller@gmail.com' },
          { label: 'Subject', value: 'Re: Din reklamation er godkendt' },
          { label: 'Status', value: 'Awaiting approval' },
        ],
      },
    },
  ],
}

export interface EmailDemoProps {
  // Customer info
  customerName?: string
  customerEmail?: string
  customerMessage?: string
  // Ticket info
  ticketNumber?: string
  ticketSubject?: string
  // Draft response
  draftResponse?: string
  // Events shown in expanded view (step cards)
  expandedEvents?: Array<{
    id: string
    title: string
    icon: React.ComponentType<{ className?: string }>
    iconBg?: boolean
    summary: string
    eventData: EventData
  }>
  // Events shown in activity timeline
  activityEvents?: ActivityEvent[]
  // Display options
  height?: string
  duration?: string
  language?: string
  // Approval options (for handover scenarios)
  showApproval?: boolean
  approvalData?: {
    title: string
    ticketNumber?: string
    ticketSubject?: string
    fieldsUpdated?: string[]
  }
}

export function EmailDemo({
  customerName = DEFAULT_SCENARIO.customer.name,
  customerEmail = DEFAULT_SCENARIO.customer.email,
  customerMessage = DEFAULT_SCENARIO.customer.message,
  ticketNumber = DEFAULT_SCENARIO.ticket.number,
  ticketSubject = DEFAULT_SCENARIO.ticket.subject,
  draftResponse = DEFAULT_SCENARIO.draftResponse,
  expandedEvents = [],
  activityEvents = DEFAULT_SCENARIO.activityEvents,
  height = '600px',
  duration = '1m 37s',
  language = 'English',
  showApproval = false,
  approvalData,
}: EmailDemoProps) {
  const [showSidePanel, setShowSidePanel] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null)

  const handleEventClick = (event: ActivityEvent | { eventData: EventData }) => {
    setSelectedEvent(event.eventData)
  }

  return (
    <div className="rounded-sm border border-border bg-card overflow-hidden">
      <div className="bg-muted flex relative" style={{ height }}>
        {/* Main content area */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-auto p-4">
            <div className="max-w-xl mx-auto space-y-4">
              <CustomerBubble
                message={{ body: customerMessage }}
                name={customerName}
                timeAgo="2m"
                variant="email"
              />

              <GreenThinkingIndicator
                onClick={() => setShowSidePanel(!showSidePanel)}
                isExpanded={showSidePanel}
                duration={duration}
                isAutopilot={false}
              />

              {/* For handover scenarios: show approval card instead of step cards */}
              {showApproval && approvalData ? (
                <>
                  <ApprovalCard
                    title={approvalData.title}
                    ticketNumber={approvalData.ticketNumber}
                    ticketSubject={approvalData.ticketSubject}
                    fieldsUpdated={approvalData.fieldsUpdated}
                  />
                  <DraftEmailComposer
                    toEmail={customerEmail}
                    draftContent={draftResponse}
                    language={language}
                  />
                </>
              ) : (
                <>
                  {/* Inline step cards - shown for non-handover email variants */}
                  {expandedEvents.length > 0 && (
                    <div className="flex flex-col items-end space-y-3">
                      {expandedEvents.map((event) => (
                        <TypedStepCard
                          key={event.id}
                          event={event}
                          onClick={() => handleEventClick(event)}
                        />
                      ))}
                    </div>
                  )}

                  {/* Wilmo's response - shown for non-handover scenarios */}
                  <AgentBubble
                    message={{ body: draftResponse }}
                    timeAgo="1m"
                    variant="email"
                  />
                </>
              )}
            </div>
          </div>
        </div>

        {/* Side panel - Activity timeline */}
        <ActivityPanel
          isOpen={showSidePanel}
          onClose={() => setShowSidePanel(false)}
          events={activityEvents}
          onEventClick={handleEventClick}
          duration={duration}
        />

        {/* Event dialog */}
        <AnimatePresence>
          <EventDialog
            isOpen={!!selectedEvent}
            onClose={() => setSelectedEvent(null)}
            event={selectedEvent}
          />
        </AnimatePresence>
      </div>
    </div>
  )
}

// Pre-configured demos for common email scenarios
export function RefundInquiryDemo(props: Partial<EmailDemoProps>) {
  return <EmailDemo {...props} />
}

export function OutOfStockInquiryDemo(props: Partial<EmailDemoProps>) {
  return (
    <EmailDemo
      customerName="Thomas"
      customerEmail="thomas.nielsen@gmail.com"
      customerMessage="<p>Hi, I've been trying to order the Classic Leather Jacket in size L but it keeps showing as out of stock. When will it be available again?</p>"
      ticketNumber="52891"
      ticketSubject="Product availability"
      draftResponse="<p>Hi Thomas,</p><p>Thank you for your interest in the Classic Leather Jacket!</p><p>I've checked our inventory and unfortunately size L is currently out of stock. We're expecting a new shipment in approximately 2-3 weeks.</p><p>I'd be happy to notify you as soon as it's back in stock. Would you like me to add you to our waiting list?</p><p>Best regards</p>"
      activityEvents={[
        {
          id: 'customer',
          title: 'Searching customers',
          subtitle: 'thomas.nielsen@gmail.com',
          icon: ShopifyIcon,
          iconBg: true,
          eventData: {
            title: 'Searching customers',
            type: 'customer',
            details: [],
            customerName: 'Thomas Nielsen',
            customerEmail: 'thomas.nielsen@gmail.com',
            totalOrders: 1,
            totalSpent: '€89.00',
          },
        },
        {
          id: 'products',
          title: 'Getting products',
          subtitle: 'Classic Leather Jacket',
          icon: ShopifyIcon,
          iconBg: true,
          eventData: {
            title: 'Getting products',
            type: 'generic',
            details: [
              { label: 'Product', value: 'Classic Leather Jacket' },
              { label: 'Size L', value: 'Out of stock' },
              { label: 'Size M', value: '3 in stock' },
            ],
          },
        },
        {
          id: 'inventory',
          title: 'Checking inventory',
          subtitle: 'Size L - Out of stock',
          icon: ShopifyIcon,
          iconBg: true,
          eventData: {
            title: 'Checking inventory',
            type: 'generic',
            details: [
              { label: 'Status', value: 'Out of stock' },
              { label: 'Expected Restock', value: '2-3 weeks' },
            ],
          },
        },
        {
          id: 'draft',
          title: 'Drafting message',
          subtitle: 'Reply to thomas.nielsen@gmail.com',
          icon: WilmoIcon,
          iconBg: true,
          pulse: true,
          eventData: {
            title: 'Drafting message',
            type: 'generic',
            details: [
              { label: 'To', value: 'thomas.nielsen@gmail.com' },
              { label: 'Status', value: 'Awaiting approval' },
            ],
          },
        },
      ]}
      {...props}
    />
  )
}

export function LateReturnRequestDemo(props: Partial<EmailDemoProps>) {
  return (
    <EmailDemo
      customerName="Maria"
      customerEmail="maria.h@outlook.com"
      customerMessage="<p>Hello,</p><p>I bought a dress 2 months ago but haven't had the chance to wear it. Can I still return it? Order #45892</p>"
      ticketNumber="53102"
      ticketSubject="Return request - order from 2 months ago"
      draftResponse="<p>Hi Maria,</p><p>Thank you for reaching out about returning your order #45892.</p><p>I understand you'd like to return the dress. Our standard return window is 30 days from delivery. Since your order was placed 2 months ago, it unfortunately falls outside our return policy.</p><p>However, as a valued customer, I'd like to offer you a store credit for the full amount if you'd like to exchange it for something else. Would this work for you?</p><p>Best regards</p>"
      activityEvents={[
        {
          id: 'customer',
          title: 'Searching customers',
          subtitle: 'maria.h@outlook.com',
          icon: ShopifyIcon,
          iconBg: true,
          eventData: {
            title: 'Searching customers',
            type: 'customer',
            details: [],
            customerName: 'Maria Hansen',
            customerEmail: 'maria.h@outlook.com',
            totalOrders: 8,
            totalSpent: '€1,245.00',
          },
        },
        {
          id: 'order',
          title: 'Getting orders',
          subtitle: 'Order #45892',
          icon: ShopifyIcon,
          iconBg: true,
          eventData: {
            title: 'Getting orders',
            type: 'order',
            details: [],
            orderNumber: '#45892',
            orderStatus: 'Paid',
            fulfillmentStatus: 'Delivered',
            orderDate: 'Nov 15, 2025',
            orderTotal: '€189.00',
          },
        },
        {
          id: 'policy',
          title: 'Checking return policy',
          subtitle: 'Outside 30-day window',
          icon: WilmoIcon,
          iconBg: true,
          eventData: {
            title: 'Checking return policy',
            type: 'generic',
            details: [
              { label: 'Days Since Order', value: '64 days' },
              { label: 'Return Window', value: '30 days' },
              { label: 'Status', value: 'Outside return window' },
            ],
          },
        },
        {
          id: 'draft',
          title: 'Drafting message',
          subtitle: 'Reply to maria.h@outlook.com',
          icon: WilmoIcon,
          iconBg: true,
          pulse: true,
          eventData: {
            title: 'Drafting message',
            type: 'generic',
            details: [
              { label: 'To', value: 'maria.h@outlook.com' },
              { label: 'Status', value: 'Awaiting approval' },
            ],
          },
        },
      ]}
      {...props}
    />
  )
}
