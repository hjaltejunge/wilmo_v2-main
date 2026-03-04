'use client'

import React, { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { EventData, ActivityEvent } from './types'
import { ShopifyIcon, WilmoIcon } from './event-cards'
import {
  GreenThinkingIndicator,
  CustomerBubble,
  AgentBubble,
  TypedStepCard,
  ActivityPanel,
  EventDialog,
  ApprovalCard,
  DraftChatComposer,
} from './shared'

// Default scenario data for order cancellation
const DEFAULT_SCENARIO = {
  customer: {
    name: 'Anna',
    message: '<p>I would like to cancel my order #12345678. I ordered the wrong size by mistake.</p>',
  },
  agent: {
    message: '<p>Hi Anna,</p><p>I\'ve just cancelled order #12345678 for you. Your refund of €89.00 will be processed within 3-5 business days.</p><p>I hope you have a wonderful day.</p>',
  },
  expandedEvents: [
    {
      id: 'cancel',
      title: 'Cancelling order',
      icon: ShopifyIcon,
      iconBg: true,
      summary: 'Order #12345678',
      eventData: {
        title: 'Cancelling order',
        type: 'order' as const,
        details: [],
        orderNumber: '#12345678',
        orderStatus: 'Cancelled',
        customerEmail: 'anna.larsen@example.com',
        orderDate: 'Jan 18, 2026',
        orderTotal: '€89.00',
        lineItems: [
          { title: 'Classic T-Shirt - Black / M', quantity: 2, price: '€29.00' },
          { title: 'Denim Jacket - Blue / L', quantity: 1, price: '€31.00' },
        ],
      },
    },
    // Hidden for now - keeping for later use
    // {
    //   id: 'update',
    //   title: 'Updating ticket',
    //   icon: WilmoIcon,
    //   iconBg: true,
    //   summary: 'Ticket #52521 resolved',
    //   eventData: {
    //     title: 'Updating ticket',
    //     type: 'ticket' as const,
    //     details: [],
    //     ticketNumber: '#52521',
    //     ticketSubject: 'Re: Ordren #12345678 er bekræftet',
    //     previousStatus: 'Open',
    //     ticketStatus: 'Resolved',
    //   },
    // },
  ],
  activityEvents: [
    {
      id: 'search',
      title: 'Searching orders',
      subtitle: 'Q 12345678',
      icon: ShopifyIcon,
      iconBg: true,
      eventData: {
        title: 'Searching orders',
        type: 'order' as const,
        details: [
          { label: 'Query', value: '12345678' },
          { label: 'Results', value: '1 order found' },
        ],
        orderNumber: '#12345678',
        orderStatus: 'Paid',
        fulfillmentStatus: 'Unfulfilled',
        customerEmail: 'anna.larsen@example.com',
        orderDate: 'Jan 18, 2026',
        orderTotal: '€89.00',
      },
    },
    {
      id: 'get',
      title: 'Getting order',
      subtitle: 'Order #12345678',
      icon: ShopifyIcon,
      iconBg: true,
      eventData: {
        title: 'Getting order',
        type: 'order' as const,
        details: [],
        orderNumber: '#12345678',
        orderStatus: 'Paid',
        fulfillmentStatus: 'Unfulfilled',
        customerEmail: 'anna.larsen@example.com',
        orderDate: 'Jan 18, 2026',
        orderTotal: '€89.00',
        lineItems: [
          { title: 'Classic T-Shirt - Black / M', quantity: 2, price: '€29.00' },
          { title: 'Denim Jacket - Blue / L', quantity: 1, price: '€31.00' },
        ],
      },
    },
    {
      id: 'cancel',
      title: 'Cancelling order',
      subtitle: 'Order #12345678',
      icon: ShopifyIcon,
      iconBg: true,
      pulse: true,
      eventData: {
        title: 'Cancelling order',
        type: 'order' as const,
        details: [{ label: 'Restock Items', value: 'Yes' }],
        orderNumber: '#12345678',
        orderStatus: 'Cancelled',
        customerEmail: 'anna.larsen@example.com',
        orderDate: 'Jan 18, 2026',
        orderTotal: '€89.00',
        lineItems: [
          { title: 'Classic T-Shirt - Black / M', quantity: 2, price: '€29.00' },
          { title: 'Denim Jacket - Blue / L', quantity: 1, price: '€31.00' },
        ],
      },
    },
    // Hidden for now - keeping for later use
    // {
    //   id: 'reply',
    //   title: 'Replying to customer',
    //   subtitle: 'anna.larsen@example.com',
    //   icon: WilmoIcon,
    //   iconBg: true,
    //   eventData: {
    //     title: 'Replying to customer',
    //     type: 'customer' as const,
    //     details: [
    //       { label: 'Type', value: 'Email Reply' },
    //       { label: 'Template', value: 'Order Cancellation' },
    //     ],
    //     customerName: 'Anna Larsen',
    //     customerEmail: 'anna.larsen@example.com',
    //     customerAddress: 'Strandvejen 42, 2900 Hellerup',
    //     totalOrders: 5,
    //     totalSpent: '€423.00',
    //   },
    // },
    // {
    //   id: 'update',
    //   title: 'Updating ticket',
    //   subtitle: 'Ticket #52521 → Resolved',
    //   icon: WilmoIcon,
    //   iconBg: true,
    //   eventData: {
    //     title: 'Updating ticket',
    //     type: 'ticket' as const,
    //     details: [],
    //     ticketNumber: '#52521',
    //     ticketSubject: 'Re: Ordren #12345678 er bekræftet',
    //     previousStatus: 'Open',
    //     ticketStatus: 'Resolved',
    //   },
    // },
  ],
}

export interface ChatDemoProps {
  // Customer message
  customerName?: string
  customerMessage?: string
  // Agent response
  agentMessage?: string
  // Events shown in expanded view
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
  showAutopilot?: boolean
  // Approval options (for handover scenarios)
  showApproval?: boolean
  approvalData?: {
    title: string
    ticketNumber?: string
    ticketSubject?: string
    fieldsUpdated?: string[]
  }
  // Draft response (for handover scenarios - editable)
  draftResponse?: string
}

export function ChatDemo({
  customerName = DEFAULT_SCENARIO.customer.name,
  customerMessage = DEFAULT_SCENARIO.customer.message,
  agentMessage = DEFAULT_SCENARIO.agent.message,
  expandedEvents = DEFAULT_SCENARIO.expandedEvents,
  activityEvents = DEFAULT_SCENARIO.activityEvents,
  height = '500px',
  duration = '97s',
  showAutopilot = true,
  showApproval = false,
  approvalData,
  draftResponse,
}: ChatDemoProps) {
  const [showSidePanel, setShowSidePanel] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null)

  const handleEventClick = (event: { eventData: EventData }) => {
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
                variant="chat"
              />

              <GreenThinkingIndicator
                onClick={() => setShowSidePanel(!showSidePanel)}
                isExpanded={showSidePanel}
                duration={duration}
                isAutopilot={showAutopilot}
              />

              {/* For handover scenarios: show approval card instead of step cards */}
              {showApproval && approvalData ? (
                <div className="flex flex-col items-end space-y-3">
                  <div className="w-full max-w-[85%]">
                    <ApprovalCard
                      title={approvalData.title}
                      ticketNumber={approvalData.ticketNumber}
                      ticketSubject={approvalData.ticketSubject}
                      fieldsUpdated={approvalData.fieldsUpdated}
                    />
                  </div>
                </div>
              ) : (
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

              {/* Show editable draft for handover, regular bubble otherwise */}
              {showApproval && draftResponse ? (
                <DraftChatComposer draftContent={draftResponse} />
              ) : (
                <AgentBubble
                  message={{ body: agentMessage }}
                  timeAgo="1m"
                  variant="chat"
                />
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

// Pre-configured demos for common scenarios
export function OrderCancellationDemo(props: Partial<ChatDemoProps>) {
  return <ChatDemo {...props} />
}

export function TrackingInquiryDemo(props: Partial<ChatDemoProps>) {
  return (
    <ChatDemo
      customerName="Mikkel"
      customerMessage="<p>Where is my order? I ordered 5 days ago and haven't received it.</p>"
      agentMessage="<p>Hi Mikkel! I've checked your order #4521.</p><p>Great news - it's out for delivery today! Expected arrival: before 6pm.</p><p>Track it here: <a href='#'>track.postnord.dk/4521</a></p>"
      expandedEvents={[
        {
          id: 'track',
          title: 'Tracking parcel',
          icon: ShopifyIcon,
          iconBg: true,
          summary: 'PostNord - Out for delivery',
          eventData: {
            title: 'Tracking parcel',
            type: 'tracking',
            details: [],
            trackingNumber: '4521-DK-12345',
            carrier: 'PostNord',
            trackingStatus: 'OUT_FOR_DELIVERY',
            trackingEvents: [
              { description: 'Out for delivery', location: 'København', timestamp: 'Today, 08:15' },
              { description: 'Arrived at distribution center', location: 'København', timestamp: 'Today, 06:00' },
              { description: 'In transit', location: 'Aarhus', timestamp: 'Yesterday, 18:00' },
            ],
          },
        },
      ]}
      activityEvents={[
        {
          id: 'customer',
          title: 'Searching customers',
          subtitle: 'mikkel@gmail.com',
          icon: ShopifyIcon,
          iconBg: true,
          eventData: {
            title: 'Searching customers',
            type: 'customer',
            details: [],
            customerName: 'Mikkel Nielsen',
            customerEmail: 'mikkel@gmail.com',
            totalOrders: 3,
            totalSpent: '€234.00',
          },
        },
        {
          id: 'order',
          title: 'Getting order',
          subtitle: 'Order #4521',
          icon: ShopifyIcon,
          iconBg: true,
          eventData: {
            title: 'Getting order',
            type: 'order',
            details: [],
            orderNumber: '#4521',
            orderStatus: 'Paid',
            fulfillmentStatus: 'Shipped',
            orderDate: 'Jan 13, 2026',
            orderTotal: '€89.00',
          },
        },
        {
          id: 'track',
          title: 'Tracking parcel',
          subtitle: 'PostNord - Out for delivery',
          icon: ShopifyIcon,
          iconBg: true,
          pulse: true,
          eventData: {
            title: 'Tracking parcel',
            type: 'tracking',
            details: [],
            trackingNumber: '4521-DK-12345',
            carrier: 'PostNord',
            trackingStatus: 'OUT_FOR_DELIVERY',
          },
        },
      ]}
      duration="2s"
      {...props}
    />
  )
}
