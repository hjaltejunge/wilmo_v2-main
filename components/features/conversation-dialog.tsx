"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { conversationExamples } from "@/components/case/conversation-examples"
import { ChatDemo } from "@/components/demo"
import { HandoverDemo } from "@/components/demo/scenarios"
import { ShopifyIcon, WilmoIcon, PostNordIcon } from "@/components/demo/event-cards"
import type { ActivityEvent } from "@/components/demo/types"

interface ConversationDialogProps {
  category: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Helper to convert plain text to HTML paragraphs
function textToHtml(text: string): string {
  return text
    .split('\n\n')
    .map(p => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
    .join('')
}

// Get chat demo props based on category with proper contextual text
function getChatDemoProps(category: string, conversation: typeof conversationExamples[string]) {
  const customerMessages = conversation.messages.filter(m => m.sender === 'customer')
  const wilmoMessages = conversation.messages.filter(m => m.sender === 'wilmo' && !m.isDraft)

  // Get the first customer message
  const firstCustomer = customerMessages[0]
  // Get the substantive wilmo response (not just "Could you provide your order number?")
  // Usually the response after they provide order details
  const mainResponse = wilmoMessages.find(m => m.text.length > 100) || wilmoMessages[wilmoMessages.length - 1]

  // Category-specific activity events
  const activityEventsByCategory: Record<string, ActivityEvent[]> = {
    Shipping: [
      {
        id: 'customer',
        title: 'Identifying customer',
        subtitle: 'customer@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identifying customer', type: 'customer' as const, details: [], customerName: 'Customer', customerEmail: 'customer@example.com', totalOrders: 3, totalSpent: '€234.00' },
      },
      {
        id: 'order',
        title: 'Getting order',
        subtitle: 'Order #12345',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Getting order', type: 'order' as const, details: [], orderNumber: '#12345', orderStatus: 'Paid', fulfillmentStatus: 'Shipped', orderDate: 'Jan 15, 2026', orderTotal: '€89.00' },
      },
      {
        id: 'track',
        title: 'Tracking shipment',
        subtitle: 'Postnord - In transit',
        icon: PostNordIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Tracking shipment', type: 'tracking' as const, details: [], trackingNumber: 'TRACKING-123456', carrier: 'Postnord', trackingStatus: 'IN_TRANSIT' },
      },
    ],
    "Return Requests": [
      {
        id: 'customer',
        title: 'Identifying customer',
        subtitle: 'customer@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identifying customer', type: 'customer' as const, details: [], customerName: 'Customer', customerEmail: 'customer@example.com', totalOrders: 5, totalSpent: '€423.00' },
      },
      {
        id: 'order',
        title: 'Getting order',
        subtitle: 'Order #67890',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Getting order', type: 'order' as const, details: [], orderNumber: '#67890', orderStatus: 'Paid', fulfillmentStatus: 'Delivered', orderDate: 'Jan 10, 2026', orderTotal: '€89.00' },
      },
      {
        id: 'return',
        title: 'Creating return label',
        subtitle: 'Postnord prepaid label',
        icon: PostNordIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Creating return label', type: 'generic' as const, details: [{ label: 'Return Policy', value: 'Within 30 days' }, { label: 'Label', value: 'Generated' }, { label: 'Carrier', value: 'Postnord' }] },
      },
    ],
    "Product Defect": [
      {
        id: 'customer',
        title: 'Identifying customer',
        subtitle: 'customer@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identifying customer', type: 'customer' as const, details: [], customerName: 'Customer', customerEmail: 'customer@example.com', totalOrders: 2, totalSpent: '€178.00' },
      },
      {
        id: 'order',
        title: 'Getting order',
        subtitle: 'Order #11111',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Getting order', type: 'order' as const, details: [], orderNumber: '#11111', orderStatus: 'Paid', fulfillmentStatus: 'Delivered', orderDate: 'Jan 12, 2026', orderTotal: '€75.00' },
      },
      {
        id: 'refund',
        title: 'Processing refund',
        subtitle: '€75.00 to original payment',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Processing refund', type: 'generic' as const, details: [{ label: 'Amount', value: '€75.00' }, { label: 'Method', value: 'Original payment' }, { label: 'Timeline', value: '3-5 business days' }] },
      },
    ],
    "Order Edits": [
      {
        id: 'customer',
        title: 'Identifying customer',
        subtitle: 'customer@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identifying customer', type: 'customer' as const, details: [], customerName: 'Customer', customerEmail: 'customer@example.com', totalOrders: 4, totalSpent: '€312.00' },
      },
      {
        id: 'order',
        title: 'Getting order',
        subtitle: 'Order #22222',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Getting order', type: 'order' as const, details: [], orderNumber: '#22222', orderStatus: 'Paid', fulfillmentStatus: 'Unfulfilled', orderDate: 'Jan 18, 2026', orderTotal: '€95.00' },
      },
      {
        id: 'edit',
        title: 'Updating shipping address',
        subtitle: 'Nørrebrogade 42, København',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Updating shipping address', type: 'generic' as const, details: [{ label: 'Field', value: 'Shipping Address' }, { label: 'New Address', value: 'Nørrebrogade 42, 2200 København N' }] },
      },
    ],
    "Pre-Sales": [
      {
        id: 'product',
        title: 'Getting product',
        subtitle: 'Nordic Wool Sweater',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Getting product', type: 'generic' as const, details: [{ label: 'Product', value: 'Nordic Wool Sweater' }, { label: 'Material', value: '100% Merino Wool' }] },
      },
      {
        id: 'inventory',
        title: 'Checking inventory',
        subtitle: 'All sizes in stock',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Checking inventory', type: 'generic' as const, details: [{ label: 'XS-M', value: 'In stock' }, { label: 'L-XXL', value: 'In stock' }] },
      },
      // Hidden for now - keeping for later use
      // {
      //   id: 'reply',
      //   title: 'Providing information',
      //   subtitle: 'Product details sent',
      //   icon: WilmoIcon,
      //   iconBg: true,
      //   pulse: true,
      //   eventData: { title: 'Providing information', type: 'generic' as const, details: [{ label: 'Topic', value: 'Sizing & Materials' }] },
      // },
    ],
    "In Stock Questions": [
      {
        id: 'product',
        title: 'Getting product',
        subtitle: 'Vintage Leather Jacket',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Getting product', type: 'generic' as const, details: [{ label: 'Product', value: 'Vintage Leather Jacket' }] },
      },
      {
        id: 'inventory',
        title: 'Checking inventory',
        subtitle: 'Size L: 5 in stock',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Checking inventory', type: 'generic' as const, details: [{ label: 'Size L', value: '5 units' }, { label: 'Status', value: 'In stock' }] },
      },
    ],
    "Cancel Order": [
      {
        id: 'customer',
        title: 'Identifying customer',
        subtitle: 'customer@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identifying customer', type: 'customer' as const, details: [], customerName: 'Customer', customerEmail: 'customer@example.com', totalOrders: 3, totalSpent: '€267.00' },
      },
      {
        id: 'order',
        title: 'Getting order',
        subtitle: 'Order #33333',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Getting order', type: 'order' as const, details: [], orderNumber: '#33333', orderStatus: 'Paid', fulfillmentStatus: 'Unfulfilled', orderDate: 'Jan 18, 2026', orderTotal: '€129.00' },
      },
      {
        id: 'cancel',
        title: 'Cancelling order',
        subtitle: 'Order cancelled, refund initiated',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Cancelling order', type: 'order' as const, details: [], orderNumber: '#33333', orderStatus: 'Cancelled', orderDate: 'Jan 18, 2026', orderTotal: '€129.00' },
      },
    ],
  }

  const DEFAULT_ACTIVITY_EVENTS = [
    {
      id: 'customer',
      title: 'Identifying customer',
      subtitle: 'customer@example.com',
      icon: ShopifyIcon,
      iconBg: true,
      eventData: { title: 'Identifying customer', type: 'customer' as const, details: [], customerName: 'Customer', customerEmail: 'customer@example.com', totalOrders: 5, totalSpent: '€423.00' },
    },
    {
      id: 'process',
      title: `Processing request`,
      subtitle: 'Analyzing inquiry',
      icon: ShopifyIcon,
      iconBg: true,
      pulse: true,
      eventData: { title: `Processing request`, type: 'generic' as const, details: [{ label: 'Category', value: category }] },
    },
    // Hidden for now - keeping for later use
    // {
    //   id: 'reply',
    //   title: 'Replying to customer',
    //   subtitle: 'Automated response',
    //   icon: WilmoIcon,
    //   iconBg: true,
    //   pulse: true,
    //   eventData: { title: 'Replying to customer', type: 'generic' as const, details: [{ label: 'Type', value: 'Automated' }] },
    // },
  ]

  // Category-specific expanded events
  const expandedEventsByCategory: Record<string, Array<{ id: string; title: string; icon: typeof ShopifyIcon; iconBg: boolean; summary: string; eventData: any }>> = {
    Shipping: [
      { id: 'track', title: 'Tracking shipment', icon: PostNordIcon, iconBg: true, summary: 'Postnord - Expected Jan 18', eventData: { title: 'Tracking shipment', type: 'tracking' as const, details: [], trackingNumber: 'TRACKING-123456', carrier: 'Postnord', trackingStatus: 'IN_TRANSIT' } },
      // Hidden for now - keeping for later use
      // { id: 'update', title: 'Updating ticket', icon: WilmoIcon, iconBg: true, summary: 'Ticket resolved', eventData: { title: 'Updating ticket', type: 'ticket' as const, details: [], ticketNumber: '#52521', ticketSubject: 'Order tracking', previousStatus: 'Open', ticketStatus: 'Resolved' } },
    ],
    "Return Requests": [
      { id: 'return', title: 'Creating return label', icon: PostNordIcon, iconBg: true, summary: 'Postnord prepaid label generated', eventData: { title: 'Creating return label', type: 'generic' as const, details: [{ label: 'Policy', value: '30-day return' }, { label: 'Carrier', value: 'Postnord' }] } },
      // Hidden for now - keeping for later use
      // { id: 'update', title: 'Updating ticket', icon: WilmoIcon, iconBg: true, summary: 'Ticket resolved', eventData: { title: 'Updating ticket', type: 'ticket' as const, details: [], ticketNumber: '#52522', ticketSubject: 'Return request', previousStatus: 'Open', ticketStatus: 'Resolved' } },
    ],
    "Product Defect": [
      { id: 'refund', title: 'Processing refund', icon: ShopifyIcon, iconBg: true, summary: '€75.00 refund initiated', eventData: { title: 'Processing refund', type: 'generic' as const, details: [{ label: 'Amount', value: '€75.00' }] } },
      // Hidden for now - keeping for later use
      // { id: 'update', title: 'Updating ticket', icon: WilmoIcon, iconBg: true, summary: 'Ticket resolved', eventData: { title: 'Updating ticket', type: 'ticket' as const, details: [], ticketNumber: '#52523', ticketSubject: 'Damaged item', previousStatus: 'Open', ticketStatus: 'Resolved' } },
    ],
    "Order Edits": [
      { id: 'edit', title: 'Updating shipping address', icon: ShopifyIcon, iconBg: true, summary: 'Address updated successfully', eventData: { title: 'Updating shipping address', type: 'generic' as const, details: [{ label: 'New Address', value: 'Nørrebrogade 42, København' }] } },
      // Hidden for now - keeping for later use
      // { id: 'update', title: 'Updating ticket', icon: WilmoIcon, iconBg: true, summary: 'Ticket resolved', eventData: { title: 'Updating ticket', type: 'ticket' as const, details: [], ticketNumber: '#52524', ticketSubject: 'Address change', previousStatus: 'Open', ticketStatus: 'Resolved' } },
    ],
    "Pre-Sales": [
      { id: 'product', title: 'Getting product info', icon: ShopifyIcon, iconBg: true, summary: 'Nordic Wool Sweater details', eventData: { title: 'Getting product info', type: 'generic' as const, details: [{ label: 'Product', value: 'Nordic Wool Sweater' }] } },
      // Hidden for now - keeping for later use
      // { id: 'update', title: 'Updating ticket', icon: WilmoIcon, iconBg: true, summary: 'Ticket resolved', eventData: { title: 'Updating ticket', type: 'ticket' as const, details: [], ticketNumber: '#52525', ticketSubject: 'Product inquiry', previousStatus: 'Open', ticketStatus: 'Resolved' } },
    ],
    "In Stock Questions": [
      { id: 'inventory', title: 'Checking inventory', icon: ShopifyIcon, iconBg: true, summary: 'Size L: 5 units available', eventData: { title: 'Checking inventory', type: 'generic' as const, details: [{ label: 'Stock', value: '5 units' }] } },
      // Hidden for now - keeping for later use
      // { id: 'update', title: 'Updating ticket', icon: WilmoIcon, iconBg: true, summary: 'Ticket resolved', eventData: { title: 'Updating ticket', type: 'ticket' as const, details: [], ticketNumber: '#52526', ticketSubject: 'Stock inquiry', previousStatus: 'Open', ticketStatus: 'Resolved' } },
    ],
    "Cancel Order": [
      { id: 'cancel', title: 'Cancelling order', icon: ShopifyIcon, iconBg: true, summary: 'Order #33333 cancelled', eventData: { title: 'Cancelling order', type: 'order' as const, details: [], orderNumber: '#33333', orderStatus: 'Cancelled', orderDate: 'Jan 18, 2026', orderTotal: '€129.00' } },
      // Hidden for now - keeping for later use
      // { id: 'update', title: 'Updating ticket', icon: WilmoIcon, iconBg: true, summary: 'Ticket resolved', eventData: { title: 'Updating ticket', type: 'ticket' as const, details: [], ticketNumber: '#52527', ticketSubject: 'Order cancellation', previousStatus: 'Open', ticketStatus: 'Resolved' } },
    ],
  }

  const DEFAULT_EXPANDED_EVENTS = [
    { id: 'process', title: `Processing ${category.toLowerCase()}`, icon: ShopifyIcon, iconBg: true, summary: `Handling ${category.toLowerCase()} request`, eventData: { title: `Processing ${category.toLowerCase()}`, type: 'generic' as const, details: [{ label: 'Category', value: category }] } },
    // Hidden for now - keeping for later use
    // { id: 'update', title: 'Updating ticket', icon: WilmoIcon, iconBg: true, summary: 'Ticket resolved', eventData: { title: 'Updating ticket', type: 'ticket' as const, details: [], ticketNumber: '#52521', ticketSubject: category, previousStatus: 'Open', ticketStatus: 'Resolved' } },
  ]

  return {
    customerName: 'Customer',
    customerMessage: textToHtml(firstCustomer?.text || ''),
    agentMessage: textToHtml(mainResponse?.text || ''),
    duration: '24s',
    height: '560px',
    expandedEvents: expandedEventsByCategory[category] || DEFAULT_EXPANDED_EVENTS,
    activityEvents: activityEventsByCategory[category] || DEFAULT_ACTIVITY_EVENTS,
  }
}

export function ConversationDialog({ category, open, onOpenChange }: ConversationDialogProps) {
  if (!category) return null

  const conversation = conversationExamples[category]

  if (!conversation) return null

  const isHumanReview = conversation.requiresHumanReview

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        size="6xl" 
        className="w-[95vw] max-h-[90vh] flex flex-col rounded-sm p-0 gap-0 overflow-hidden"
        onEscapeKeyDown={(e) => e.stopPropagation()}
      >
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border shrink-0">
          <DialogTitle className="text-2xl font-serif font-medium">{conversation.title}</DialogTitle>
          <DialogDescription className="text-sm mt-2 text-muted-foreground">{conversation.description}</DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {isHumanReview ? (
            // Use the same HandoverDemo as the product page (approval + draft flow)
            <HandoverDemo variant="email" height="560px" />
          ) : (
            <ChatDemo {...getChatDemoProps(category, conversation)} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
