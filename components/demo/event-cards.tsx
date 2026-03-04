'use client'

import React from 'react'
import Image from 'next/image'
import { Package, MapPin, Truck, User, MessageSquare, ShoppingBag, CheckCircle2 } from 'lucide-react'
import type { EventData } from './types'
import { BRAND } from '@/lib/asset-paths'

// Shopify icon using actual logo
export function ShopifyIcon({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded bg-card w-6 h-6 overflow-hidden ${className}`}>
      <Image
        src="/assets/integrations/shopify-icon-logo.webp"
        alt="Shopify"
        width={20}
        height={20}
        className="object-contain"
      />
    </div>
  )
}

// Wilmo icon using actual logo
export function WilmoIcon({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded bg-card w-6 h-6 overflow-hidden ${className}`}>
      <Image
        src={BRAND.logo}
        alt="Wilmo"
        width={20}
        height={20}
        className="object-contain"
      />
    </div>
  )
}

// Reversio icon using actual logo
export function ReversioIcon({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded bg-card w-6 h-6 overflow-hidden ${className}`}>
      <Image
        src="/assets/integrations/reversio-icon-logo.webp"
        alt="Reversio"
        width={20}
        height={20}
        className="object-contain"
      />
    </div>
  )
}

// PostNord icon
export function PostNordIcon({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded bg-card w-6 h-6 overflow-hidden ${className}`}>
      <Image
        src="/assets/integrations/postnord-logo.webp"
        alt="PostNord"
        width={20}
        height={20}
        className="object-contain"
      />
    </div>
  )
}

// GLS icon
export function GLSIcon({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded bg-card w-6 h-6 overflow-hidden ${className}`}>
      <Image
        src="/assets/integrations/gls-logo.webp"
        alt="GLS"
        width={20}
        height={20}
        className="object-contain"
      />
    </div>
  )
}

// DAO icon
export function DAOIcon({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded bg-card w-6 h-6 overflow-hidden ${className}`}>
      <Image
        src="/assets/integrations/dao-logo.webp"
        alt="DAO"
        width={20}
        height={20}
        className="object-contain"
      />
    </div>
  )
}

// DHL/Bring icon
export function BringIcon({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded bg-card w-6 h-6 overflow-hidden ${className}`}>
      <Image
        src="/assets/integrations/bring-icon-logo.png"
        alt="Bring"
        width={20}
        height={20}
        className="object-contain"
      />
    </div>
  )
}

// Order Event Card - displays order details
export function OrderEventCard({ event }: { event: EventData }) {
  return (
    <div className="space-y-4">
      {/* Order Header */}
      <div className="rounded-sm border border-border bg-card overflow-hidden">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-sm bg-card w-6 h-6 overflow-hidden">
              <Image
                src="/assets/integrations/shopify-icon-logo.webp"
                alt="Shopify"
                width={20}
                height={20}
                className="object-contain"
              />
            </div>
            <span className="text-sm font-medium text-foreground">{event.title}</span>
          </div>
          {event.orderStatus && (
            <span className={`text-xs font-medium px-2 py-0.5 rounded-sm ${
              event.orderStatus === 'Cancelled' ? 'bg-red-100 text-red-700' :
              event.orderStatus === 'Paid' ? 'bg-green-100 text-green-700' :
              'bg-secondary text-muted-foreground'
            }`}>
              {event.orderStatus}
            </span>
          )}
        </div>

        <div className="mx-4 mb-3 rounded-sm border border-border bg-secondary/50 p-3 space-y-2">
          {event.orderNumber && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Order</span>
              <span className="font-medium text-foreground">{event.orderNumber}</span>
            </div>
          )}
          {event.customerEmail && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Customer</span>
              <span className="text-foreground">{event.customerEmail}</span>
            </div>
          )}
          {event.orderDate && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Date</span>
              <span className="text-foreground">{event.orderDate}</span>
            </div>
          )}
          {event.fulfillmentStatus && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Fulfillment</span>
              <span className="text-foreground">{event.fulfillmentStatus}</span>
            </div>
          )}
          {event.orderTotal && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Total</span>
              <span className="font-medium text-foreground">{event.orderTotal}</span>
            </div>
          )}
        </div>

        {/* Line Items */}
        {event.lineItems && event.lineItems.length > 0 && (
          <div className="mx-4 mb-3">
            <div className="text-xs text-muted-foreground mb-2">Items</div>
            <div className="space-y-2">
              {event.lineItems.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Package className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-foreground">{item.title}</span>
                    <span className="text-muted-foreground">×{item.quantity}</span>
                  </div>
                  <span className="text-muted-foreground">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Additional Details */}
        {event.details && event.details.length > 0 && (
          <div className="mx-4 mb-3 pt-2 border-t border-border">
            {event.details.map((detail, i) => (
              <div key={i} className="flex justify-between text-xs py-1">
                <span className="text-muted-foreground">{detail.label}</span>
                <span className="text-foreground">{detail.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Customer Event Card - displays customer details
export function CustomerEventCard({ event }: { event: EventData }) {
  return (
    <div className="rounded-sm border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <User className="h-4 w-4 text-primary" />
        </div>
        <div>
          <div className="text-sm font-medium text-foreground">{event.customerName || 'Customer'}</div>
          {event.customerEmail && (
            <div className="text-xs text-muted-foreground">{event.customerEmail}</div>
          )}
        </div>
      </div>

      <div className="mx-4 mb-3 rounded-sm border border-border bg-secondary/50 p-3 space-y-2">
        {event.customerAddress && (
          <div className="flex items-start gap-2 text-xs">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground mt-0.5" />
            <span className="text-foreground">{event.customerAddress}</span>
          </div>
        )}
        {event.totalOrders !== undefined && (
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Total Orders</span>
            <span className="text-foreground">{event.totalOrders}</span>
          </div>
        )}
        {event.totalSpent && (
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Total Spent</span>
            <span className="font-medium text-foreground">{event.totalSpent}</span>
          </div>
        )}
      </div>

      {event.details && event.details.length > 0 && (
        <div className="mx-4 mb-3">
          {event.details.map((detail, i) => (
            <div key={i} className="flex justify-between text-xs py-1">
              <span className="text-muted-foreground">{detail.label}</span>
              <span className="text-foreground">{detail.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Tracking Event Card - displays shipment tracking
export function TrackingEventCard({ event }: { event: EventData }) {
  const getStatusColor = (status?: string) => {
    switch (status?.toUpperCase()) {
      case 'DELIVERED': return 'bg-green-100 text-green-700'
      case 'IN_TRANSIT': return 'bg-primary/10 text-primary'
      case 'OUT_FOR_DELIVERY': return 'bg-yellow-100 text-yellow-700'
      default: return 'bg-secondary text-muted-foreground'
    }
  }

  return (
    <div className="rounded-sm border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Truck className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-foreground">{event.carrier || 'Tracking'}</span>
        </div>
        {event.trackingStatus && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-sm ${getStatusColor(event.trackingStatus)}`}>
            {event.trackingStatus.replace(/_/g, ' ')}
          </span>
        )}
      </div>

      <div className="mx-4 mb-3 rounded-sm border border-border bg-secondary/50 p-3 space-y-2">
        {event.trackingNumber && (
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Tracking #</span>
            <span className="font-mono text-foreground">{event.trackingNumber}</span>
          </div>
        )}
      </div>

      {/* Tracking Timeline */}
      {event.trackingEvents && event.trackingEvents.length > 0 && (
        <div className="mx-4 mb-3">
          <div className="space-y-3">
            {event.trackingEvents.map((te, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-primary' : 'bg-border'}`} />
                  {i < event.trackingEvents!.length - 1 && (
                    <div className="w-0.5 h-full bg-border my-1" />
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <div className="text-xs font-medium text-foreground">{te.description}</div>
                  <div className="text-xs text-muted-foreground">{te.location} • {te.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Ticket Event Card - displays ticket details
export function TicketEventCard({ event }: { event: EventData }) {
  const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
      case 'resolved': return 'bg-green-100 text-green-700'
      case 'open': return 'bg-primary/10 text-primary'
      case 'pending': return 'bg-yellow-100 text-yellow-700'
      default: return 'bg-secondary text-muted-foreground'
    }
  }

  return (
    <div className="rounded-sm border border-border bg-card overflow-hidden">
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
          <span className="text-sm font-medium text-foreground">{event.title}</span>
        </div>
        {event.ticketStatus && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-sm ${getStatusColor(event.ticketStatus)}`}>
            {event.ticketStatus}
          </span>
        )}
      </div>

      <div className="mx-4 mb-3 rounded-sm border border-border bg-secondary/50 p-3 space-y-2">
        {event.ticketNumber && (
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Ticket</span>
            <span className="font-medium text-foreground">{event.ticketNumber}</span>
          </div>
        )}
        {event.ticketSubject && (
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Subject</span>
            <span className="text-foreground truncate max-w-[200px]">{event.ticketSubject}</span>
          </div>
        )}
        {event.previousStatus && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground">Status Change</span>
            <span className="text-muted-foreground/70">{event.previousStatus}</span>
            <span className="text-muted-foreground/70">→</span>
            <span className={`font-medium ${event.ticketStatus === 'Resolved' ? 'text-green-600' : 'text-foreground'}`}>
              {event.ticketStatus}
            </span>
          </div>
        )}
        {event.ticketCreated && (
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Created</span>
            <span className="text-foreground">{event.ticketCreated}</span>
          </div>
        )}
      </div>

      {event.details && event.details.length > 0 && (
        <div className="mx-4 mb-3">
          {event.details.map((detail, i) => (
            <div key={i} className="flex justify-between text-xs py-1">
              <span className="text-muted-foreground">{detail.label}</span>
              <span className="text-foreground">{detail.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Generic Event Card - fallback for other event types
export function GenericEventCard({ event }: { event: EventData }) {
  return (
    <div className="rounded-sm border border-border bg-card overflow-hidden">
      <div className="px-4 py-3">
        <span className="text-sm font-medium text-foreground">{event.title}</span>
      </div>

      {event.details && event.details.length > 0 && (
        <div className="mx-4 mb-3 rounded-sm border border-border bg-secondary/50 p-3 space-y-2">
          {event.details.map((detail, i) => (
            <div key={i} className="flex justify-between text-xs">
              <span className="text-muted-foreground">{detail.label}</span>
              <span className="text-foreground">{detail.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Event Card Router - automatically picks the right card based on type
export function EventCard({ event }: { event: EventData }) {
  switch (event.type) {
    case 'order':
      return <OrderEventCard event={event} />
    case 'customer':
      return <CustomerEventCard event={event} />
    case 'tracking':
      return <TrackingEventCard event={event} />
    case 'ticket':
      return <TicketEventCard event={event} />
    default:
      return <GenericEventCard event={event} />
  }
}
