'use client'

import React from 'react'
import { ChatDemo, type ChatDemoProps } from './chat-demo'
import { EmailDemo, type EmailDemoProps } from './email-demo'
import { ShopifyIcon, WilmoIcon, ReversioIcon, PostNordIcon, GLSIcon, DAOIcon, BringIcon } from './event-cards'
import type { ActivityEvent, EventData } from './types'

// Shared types for scenario components
export type DemoVariant = 'chat' | 'email'

export interface ScenarioDemoProps {
  variant?: DemoVariant
  height?: string
}

// Helper to create activity events
function createActivityEvent(
  id: string,
  title: string,
  subtitle: string,
  icon: React.ComponentType<{ className?: string }>,
  eventData: EventData,
  options?: { iconBg?: boolean; pulse?: boolean }
): ActivityEvent {
  return {
    id,
    title,
    subtitle,
    icon,
    iconBg: options?.iconBg ?? true,
    pulse: options?.pulse ?? false,
    eventData,
  }
}

// =============================================================================
// 1. ORDER TRACKING DEMO
// =============================================================================
const orderTrackingData = {
  customer: {
    name: 'Mikkel',
    email: 'mikkel.jensen@gmail.com',
    message: '<p>Hi, where is my order? I ordered 5 days ago and still haven\'t received anything.</p>',
  },
  agent: {
    message: '<p>Hi Mikkel!</p><p>I\'ve checked your order #4521 and great news - it\'s out for delivery today! Expected arrival is before 6pm.</p><p>You can track it here: <a href="#">track.postnord.dk/4521</a></p><p>Have a great day!</p>',
  },
  draft: '<p>Hi Mikkel!</p><p>I\'ve checked your order #4521 and great news - it\'s out for delivery today! Expected arrival is before 6pm.</p><p>You can track it here: track.postnord.dk/4521</p><p>Have a great day!</p>',
  expandedEvents: [
    {
      id: 'track',
      title: 'Tracking parcel',
      icon: PostNordIcon,
      iconBg: true,
      summary: 'PostNord - Out for delivery',
      eventData: {
        title: 'Tracking parcel',
        type: 'tracking' as const,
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
  ],
  activityEvents: [
    createActivityEvent('customer', 'Searching customers', 'mikkel.jensen@gmail.com', ShopifyIcon, {
      title: 'Searching customers',
      type: 'customer',
      details: [],
      customerName: 'Mikkel Jensen',
      customerEmail: 'mikkel.jensen@gmail.com',
      totalOrders: 3,
      totalSpent: '€234.00',
    }),
    createActivityEvent('order', 'Getting order', 'Order #4521', ShopifyIcon, {
      title: 'Getting order',
      type: 'order',
      details: [],
      orderNumber: '#4521',
      orderStatus: 'Paid',
      fulfillmentStatus: 'Shipped',
      orderDate: 'Jan 13, 2026',
      orderTotal: '€89.00',
    }),
    createActivityEvent('track', 'Tracking parcel', 'PostNord - Out for delivery', PostNordIcon, {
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
    }, { pulse: true }),
  ],
}

export function OrderTrackingDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={orderTrackingData.customer.name}
        customerEmail={orderTrackingData.customer.email}
        customerMessage={orderTrackingData.customer.message}
        ticketNumber="53201"
        ticketSubject="Where is my order?"
        draftResponse={orderTrackingData.draft}
        expandedEvents={orderTrackingData.expandedEvents}
        activityEvents={orderTrackingData.activityEvents}
        height={height}
        duration="2s"
      />
    )
  }

  return (
    <ChatDemo
      customerName={orderTrackingData.customer.name}
      customerMessage={orderTrackingData.customer.message}
      agentMessage={orderTrackingData.agent.message}
      expandedEvents={orderTrackingData.expandedEvents}
      activityEvents={orderTrackingData.activityEvents}
      height={height}
      duration="2s"
    />
  )
}

// =============================================================================
// 2. RETURN & REFUNDS DEMO
// =============================================================================
const returnData = {
  customer: {
    name: 'Sophie',
    email: 'sophie.andersen@gmail.com',
    message: '<p>Hi, I received my order yesterday but the dress doesn\'t fit. Can I return it for a refund?</p><p>Order #78234</p>',
  },
  agent: {
    message: '<p>Hi Sophie!</p><p>Of course! I\'ve created a return for your order #78234.</p><p>Here\'s your return label: <a href="#">return.postnord.dk/78234</a></p><p>Once we receive the item, your refund of €129.00 will be processed within 3-5 business days.</p>',
  },
  draft: '<p>Hi Sophie!</p><p>Of course! I\'ve created a return for your order #78234.</p><p>Here\'s your return label: return.postnord.dk/78234</p><p>Once we receive the item, your refund of €129.00 will be processed within 3-5 business days.</p>',
  expandedEvents: [
    {
      id: 'return',
      title: 'Creating return',
      icon: ReversioIcon,
      iconBg: true,
      summary: 'Return label generated',
      eventData: {
        title: 'Creating return',
        type: 'generic' as const,
        details: [
          { label: 'Order', value: '#78234' },
          { label: 'Return Type', value: 'Full refund' },
          { label: 'Label', value: 'Generated' },
        ],
      },
    },
  ],
  activityEvents: [
    createActivityEvent('customer', 'Searching customers', 'sophie.andersen@gmail.com', ShopifyIcon, {
      title: 'Searching customers',
      type: 'customer',
      details: [],
      customerName: 'Sophie Andersen',
      customerEmail: 'sophie.andersen@gmail.com',
      totalOrders: 5,
      totalSpent: '€567.00',
    }),
    createActivityEvent('order', 'Getting order', 'Order #78234', ShopifyIcon, {
      title: 'Getting order',
      type: 'order',
      details: [],
      orderNumber: '#78234',
      orderStatus: 'Paid',
      fulfillmentStatus: 'Delivered',
      customerEmail: 'sophie.andersen@gmail.com',
      orderDate: 'Jan 17, 2026',
      orderTotal: '€129.00',
      lineItems: [
        { title: 'Summer Dress - Blue / M', quantity: 1, price: '€129.00' },
      ],
    }),
    createActivityEvent('policy', 'Checking return policy', 'Within 30-day window', WilmoIcon, {
      title: 'Checking return policy',
      type: 'generic',
      details: [
        { label: 'Days Since Delivery', value: '1 day' },
        { label: 'Return Window', value: '30 days' },
        { label: 'Status', value: 'Eligible for return' },
      ],
    }),
    createActivityEvent('return', 'Creating return', 'Return label generated', ReversioIcon, {
      title: 'Creating return',
      type: 'generic',
      details: [
        { label: 'Order', value: '#78234' },
        { label: 'Return Type', value: 'Full refund' },
        { label: 'Label', value: 'Generated' },
        { label: 'Refund Amount', value: '€129.00' },
      ],
    }, { pulse: true }),
  ],
}

export function ReturnDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={returnData.customer.name}
        customerEmail={returnData.customer.email}
        customerMessage={returnData.customer.message}
        ticketNumber="53245"
        ticketSubject="Return request - Order #78234"
        draftResponse={returnData.draft}
        expandedEvents={returnData.expandedEvents}
        activityEvents={returnData.activityEvents}
        height={height}
        duration="4s"
      />
    )
  }

  return (
    <ChatDemo
      customerName={returnData.customer.name}
      customerMessage={returnData.customer.message}
      agentMessage={returnData.agent.message}
      expandedEvents={returnData.expandedEvents}
      activityEvents={returnData.activityEvents}
      height={height}
      duration="4s"
    />
  )
}

// =============================================================================
// 2B. REFUND DEMO (simple Shopify refund, no return label)
// =============================================================================
const refundData = {
  customer: {
    name: 'Lars',
    email: 'lars.hansen@gmail.com',
    message: '<p>Hi, I was charged twice for order #91234. Can you please refund the duplicate charge?</p>',
  },
  agent: {
    message: '<p>Hi Lars!</p><p>I apologize for the inconvenience. I can see the duplicate charge on order #91234.</p><p>I\'ve processed a refund of €156.00 for the duplicate payment. You should see it back in your account within 3-5 business days.</p><p>Is there anything else I can help with?</p>',
  },
  draft: '<p>Hi Lars!</p><p>I apologize for the inconvenience. I can see the duplicate charge on order #91234.</p><p>I\'ve processed a refund of €156.00 for the duplicate payment. You should see it back in your account within 3-5 business days.</p><p>Is there anything else I can help with?</p>',
  expandedEvents: [
    {
      id: 'refund',
      title: 'Processing refund',
      icon: ShopifyIcon,
      iconBg: true,
      summary: '€156.00 refunded',
      eventData: {
        title: 'Processing refund',
        type: 'order' as const,
        details: [
          { label: 'Order', value: '#91234' },
          { label: 'Refund Amount', value: '€156.00' },
          { label: 'Reason', value: 'Duplicate charge' },
        ],
        orderNumber: '#91234',
        orderStatus: 'Refunded',
        orderTotal: '€156.00',
      },
    },
  ],
  activityEvents: [
    createActivityEvent('customer', 'Searching customers', 'lars.hansen@gmail.com', ShopifyIcon, {
      title: 'Searching customers',
      type: 'customer',
      details: [],
      customerName: 'Lars Hansen',
      customerEmail: 'lars.hansen@gmail.com',
      totalOrders: 12,
      totalSpent: '€1,234.00',
    }),
    createActivityEvent('order', 'Getting order', 'Order #91234', ShopifyIcon, {
      title: 'Getting order',
      type: 'order',
      details: [],
      orderNumber: '#91234',
      orderStatus: 'Paid',
      fulfillmentStatus: 'Fulfilled',
      customerEmail: 'lars.hansen@gmail.com',
      orderDate: 'Jan 15, 2026',
      orderTotal: '€156.00',
      lineItems: [
        { title: 'Winter Boots - Brown / 42', quantity: 1, price: '€156.00' },
      ],
    }),
    createActivityEvent('payments', 'Checking payments', '2 charges found', ShopifyIcon, {
      title: 'Checking payments',
      type: 'generic',
      details: [
        { label: 'Charge 1', value: '€156.00 - Jan 15, 10:23' },
        { label: 'Charge 2', value: '€156.00 - Jan 15, 10:24' },
        { label: 'Status', value: 'Duplicate detected' },
      ],
    }),
    createActivityEvent('refund', 'Processing refund', '€156.00 → Lars Hansen', ShopifyIcon, {
      title: 'Processing refund',
      type: 'order',
      details: [
        { label: 'Order', value: '#91234' },
        { label: 'Refund Amount', value: '€156.00' },
        { label: 'Reason', value: 'Duplicate charge' },
        { label: 'ETA', value: '3-5 business days' },
      ],
      orderNumber: '#91234',
      orderStatus: 'Refunded',
      orderTotal: '€156.00',
    }, { pulse: true }),
  ],
}

export function RefundDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={refundData.customer.name}
        customerEmail={refundData.customer.email}
        customerMessage={refundData.customer.message}
        ticketNumber="53256"
        ticketSubject="Duplicate charge - Order #91234"
        draftResponse={refundData.draft}
        expandedEvents={refundData.expandedEvents}
        activityEvents={refundData.activityEvents}
        height={height}
        duration="3s"
      />
    )
  }

  return (
    <ChatDemo
      customerName={refundData.customer.name}
      customerMessage={refundData.customer.message}
      agentMessage={refundData.agent.message}
      expandedEvents={refundData.expandedEvents}
      activityEvents={refundData.activityEvents}
      height={height}
      duration="3s"
    />
  )
}

// =============================================================================
// 3. PRODUCT QUESTIONS DEMO
// =============================================================================
const productQuestionsData = {
  customer: {
    name: 'Emma',
    email: 'emma.nielsen@outlook.com',
    message: '<p>Hi! I\'m looking at the Classic Wool Coat. I\'m usually between sizes - should I go with M or L? Also, is it warm enough for Danish winters?</p>',
  },
  agent: {
    message: '<p>Hi Emma!</p><p>Great choice! The Classic Wool Coat runs slightly fitted, so if you\'re between sizes, I\'d recommend going with the L for a more comfortable fit, especially if you want to layer underneath.</p><p>It\'s made with 80% wool and has a quilted lining, so it\'s definitely warm enough for Danish winters! Many customers wear it as their main winter coat.</p><p>We have 4 in stock in size L if you\'d like to order.</p>',
  },
  draft: '<p>Hi Emma!</p><p>Great choice! The Classic Wool Coat runs slightly fitted, so if you\'re between sizes, I\'d recommend going with the L for a more comfortable fit, especially if you want to layer underneath.</p><p>It\'s made with 80% wool and has a quilted lining, so it\'s definitely warm enough for Danish winters! Many customers wear it as their main winter coat.</p><p>We have 4 in stock in size L if you\'d like to order.</p>',
  expandedEvents: [
    {
      id: 'product',
      title: 'Getting product',
      icon: ShopifyIcon,
      iconBg: true,
      summary: 'Classic Wool Coat - 4 in stock (L)',
      eventData: {
        title: 'Getting product',
        type: 'generic' as const,
        details: [
          { label: 'Product', value: 'Classic Wool Coat' },
          { label: 'Material', value: '80% Wool, 20% Polyester' },
          { label: 'Size L Stock', value: '4 available' },
        ],
      },
    },
  ],
  activityEvents: [
    createActivityEvent('customer', 'Searching customers', 'emma.nielsen@outlook.com', ShopifyIcon, {
      title: 'Searching customers',
      type: 'customer',
      details: [],
      customerName: 'Emma Nielsen',
      customerEmail: 'emma.nielsen@outlook.com',
      totalOrders: 2,
      totalSpent: '€198.00',
    }),
    createActivityEvent('product', 'Getting product', 'Classic Wool Coat', ShopifyIcon, {
      title: 'Getting product',
      type: 'generic',
      details: [
        { label: 'Product', value: 'Classic Wool Coat' },
        { label: 'Price', value: '€299.00' },
        { label: 'Material', value: '80% Wool, 20% Polyester' },
        { label: 'Size L Stock', value: '4 available' },
      ],
    }),
    createActivityEvent('inventory', 'Checking inventory', 'Size L - 4 in stock', ShopifyIcon, {
      title: 'Checking inventory',
      type: 'generic',
      details: [
        { label: 'Size M', value: '2 in stock' },
        { label: 'Size L', value: '4 in stock' },
        { label: 'Size XL', value: '1 in stock' },
      ],
    }),
    createActivityEvent('sizeguide', 'Reading size guide', 'Runs slightly fitted', WilmoIcon, {
      title: 'Reading size guide',
      type: 'generic',
      details: [
        { label: 'Fit', value: 'Slightly fitted' },
        { label: 'Recommendation', value: 'Size up if between sizes' },
      ],
    }, { pulse: true }),
  ],
}

export function ProductQuestionsDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={productQuestionsData.customer.name}
        customerEmail={productQuestionsData.customer.email}
        customerMessage={productQuestionsData.customer.message}
        ticketNumber="53267"
        ticketSubject="Question about Classic Wool Coat"
        draftResponse={productQuestionsData.draft}
        expandedEvents={productQuestionsData.expandedEvents}
        activityEvents={productQuestionsData.activityEvents}
        height={height}
        duration="3s"
      />
    )
  }

  return (
    <ChatDemo
      customerName={productQuestionsData.customer.name}
      customerMessage={productQuestionsData.customer.message}
      agentMessage={productQuestionsData.agent.message}
      expandedEvents={productQuestionsData.expandedEvents}
      activityEvents={productQuestionsData.activityEvents}
      height={height}
      duration="3s"
    />
  )
}

// =============================================================================
// 4. CANCELLATION DEMO
// =============================================================================
const cancellationData = {
  customer: {
    name: 'Anna',
    email: 'anna.larsen@example.com',
    message: '<p>I would like to cancel my order #12345678. I ordered the wrong size by mistake.</p>',
  },
  agent: {
    message: '<p>Hi Anna,</p><p>I\'ve just cancelled order #12345678 for you. Your refund of €89.00 will be processed within 3-5 business days.</p><p>I hope you have a wonderful day!</p>',
  },
  draft: '<p>Hi Anna,</p><p>I\'ve just cancelled order #12345678 for you. Your refund of €89.00 will be processed within 3-5 business days.</p><p>I hope you have a wonderful day!</p>',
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
  ],
  activityEvents: [
    createActivityEvent('search', 'Searching orders', 'Q 12345678', ShopifyIcon, {
      title: 'Searching orders',
      type: 'order',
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
    }),
    createActivityEvent('get', 'Getting order', 'Order #12345678', ShopifyIcon, {
      title: 'Getting order',
      type: 'order',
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
    }),
    createActivityEvent('cancel', 'Cancelling order', 'Order #12345678', ShopifyIcon, {
      title: 'Cancelling order',
      type: 'order',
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
    }, { pulse: true }),
  ],
}

export function CancellationDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={cancellationData.customer.name}
        customerEmail={cancellationData.customer.email}
        customerMessage={cancellationData.customer.message}
        ticketNumber="52521"
        ticketSubject="Cancel order #12345678"
        draftResponse={cancellationData.draft}
        expandedEvents={cancellationData.expandedEvents}
        activityEvents={cancellationData.activityEvents}
        height={height}
        duration="97s"
      />
    )
  }

  return (
    <ChatDemo
      customerName={cancellationData.customer.name}
      customerMessage={cancellationData.customer.message}
      agentMessage={cancellationData.agent.message}
      expandedEvents={cancellationData.expandedEvents}
      activityEvents={cancellationData.activityEvents}
      height={height}
      duration="97s"
    />
  )
}

// =============================================================================
// 5. HANDOVER TO HUMAN DEMO (with approval)
// =============================================================================
const handoverData = {
  customer: {
    name: 'Frederik',
    email: 'frederik.andersen@gmail.com',
    message: '<p>This is absolutely unacceptable! I\'ve had 3 orders in a row with problems - wrong items, late delivery, and now a damaged package. I want a full refund for everything AND compensation for my time. I\'ve been a customer for 5 years and this is how you treat me?</p>',
  },
  agent: {
    message: '<p>Hi Frederik,</p><p>I\'m truly sorry for the frustrating experience you\'ve had with your recent orders. This is not the level of service we strive to provide, especially to a valued long-term customer like yourself.</p><p>I\'ve reviewed all three orders and I completely understand your frustration. I\'d like to offer you a full refund for the damaged order (#89234) plus a €50 store credit as a gesture of goodwill for the inconvenience.</p><p>Would this resolution work for you?</p>',
  },
  draft: '<p>Hi Frederik,</p><p>I\'m truly sorry for the frustrating experience you\'ve had with your recent orders. This is not the level of service we strive to provide, especially to a valued long-term customer like yourself.</p><p>I\'ve reviewed all three orders and I completely understand your frustration. I\'d like to offer you a full refund for the damaged order (#89234) plus a €50 store credit as a gesture of goodwill for the inconvenience.</p><p>Would this resolution work for you?</p>',
  expandedEvents: [
    {
      id: 'escalate',
      title: 'Requesting approval',
      icon: WilmoIcon,
      iconBg: true,
      summary: 'Compensation requires approval',
      eventData: {
        title: 'Requesting approval',
        type: 'generic' as const,
        details: [
          { label: 'Reason', value: 'Compensation exceeds threshold' },
          { label: 'Amount', value: '€50 store credit' },
          { label: 'Status', value: 'Awaiting approval' },
        ],
      },
    },
  ],
  activityEvents: [
    createActivityEvent('customer', 'Searching customers', 'frederik.andersen@gmail.com', ShopifyIcon, {
      title: 'Searching customers',
      type: 'customer',
      details: [],
      customerName: 'Frederik Andersen',
      customerEmail: 'frederik.andersen@gmail.com',
      totalOrders: 47,
      totalSpent: '€4,892.00',
    }),
    createActivityEvent('orders', 'Getting recent orders', '3 orders with issues', ShopifyIcon, {
      title: 'Getting recent orders',
      type: 'order',
      details: [
        { label: 'Order #89234', value: 'Damaged package' },
        { label: 'Order #88901', value: 'Late delivery' },
        { label: 'Order #88456', value: 'Wrong items' },
      ],
      orderNumber: '#89234',
      orderStatus: 'Issue reported',
      orderTotal: '€234.00',
    }),
    createActivityEvent('sentiment', 'Analyzing sentiment', 'Negative - frustrated customer', WilmoIcon, {
      title: 'Analyzing sentiment',
      type: 'generic',
      details: [
        { label: 'Sentiment', value: 'Negative' },
        { label: 'Priority', value: 'High' },
        { label: 'Customer Value', value: 'VIP (5 years)' },
      ],
    }),
    createActivityEvent('policy', 'Checking compensation policy', 'Requires approval', WilmoIcon, {
      title: 'Checking compensation policy',
      type: 'generic',
      details: [
        { label: 'Requested', value: '€50 store credit' },
        { label: 'Threshold', value: '€25 (auto-approve)' },
        { label: 'Status', value: 'Requires human approval' },
      ],
    }),
    createActivityEvent('draft', 'Drafting response', 'Awaiting approval', WilmoIcon, {
      title: 'Drafting response',
      type: 'generic',
      details: [
        { label: 'To', value: 'frederik.andersen@gmail.com' },
        { label: 'Status', value: 'Awaiting approval' },
        { label: 'Reason', value: 'Compensation exceeds threshold' },
      ],
    }, { pulse: true }),
  ],
  approval: {
    title: 'Compensation Approval',
    ticketNumber: '53301',
    ticketSubject: 'Multiple order issues - compensation request',
    fieldsUpdated: ['Store credit: €50', 'Full refund: Order #89234'],
  },
}

export function HandoverDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={handoverData.customer.name}
        customerEmail={handoverData.customer.email}
        customerMessage={handoverData.customer.message}
        ticketNumber={handoverData.approval.ticketNumber}
        ticketSubject={handoverData.approval.ticketSubject}
        draftResponse={handoverData.draft}
        expandedEvents={handoverData.expandedEvents}
        activityEvents={handoverData.activityEvents}
        height={height}
        duration="12s"
        showApproval
        approvalData={handoverData.approval}
      />
    )
  }

  return (
    <ChatDemo
      customerName={handoverData.customer.name}
      customerMessage={handoverData.customer.message}
      expandedEvents={handoverData.expandedEvents}
      activityEvents={handoverData.activityEvents}
      height={height}
      duration="12s"
      showAutopilot={false}
      showApproval
      approvalData={handoverData.approval}
      draftResponse={handoverData.draft}
    />
  )
}

// =============================================================================
// 6. MULTILINGUAL SUPPORT DEMO
// =============================================================================
const multilingualData = {
  customer: {
    name: 'Hans',
    email: 'hans.muller@web.de',
    message: '<p>Hallo, ich habe eine Frage zu meiner Bestellung #DE78234. Wann wird sie geliefert? Ich habe schon seit einer Woche gewartet.</p>',
  },
  agent: {
    message: '<p>Hallo Hans!</p><p>Vielen Dank für Ihre Nachricht. Ich habe Ihre Bestellung #DE78234 überprüft.</p><p>Gute Nachrichten - Ihr Paket ist bereits unterwegs und sollte morgen bei Ihnen ankommen. Der Tracking-Link: <a href="#">dhl.de/tracking/DE78234</a></p><p>Ich wünsche Ihnen einen schönen Tag!</p>',
  },
  draft: '<p>Hallo Hans!</p><p>Vielen Dank für Ihre Nachricht. Ich habe Ihre Bestellung #DE78234 überprüft.</p><p>Gute Nachrichten - Ihr Paket ist bereits unterwegs und sollte morgen bei Ihnen ankommen. Der Tracking-Link: dhl.de/tracking/DE78234</p><p>Ich wünsche Ihnen einen schönen Tag!</p>',
  expandedEvents: [
    {
      id: 'translate',
      title: 'Detecting language',
      icon: WilmoIcon,
      iconBg: true,
      summary: 'German (DE) detected',
      eventData: {
        title: 'Detecting language',
        type: 'generic' as const,
        details: [
          { label: 'Detected', value: 'German (DE)' },
          { label: 'Confidence', value: '99%' },
          { label: 'Response', value: 'German' },
        ],
      },
    },
  ],
  activityEvents: [
    createActivityEvent('language', 'Detecting language', 'German (DE)', WilmoIcon, {
      title: 'Detecting language',
      type: 'generic',
      details: [
        { label: 'Detected', value: 'German (DE)' },
        { label: 'Confidence', value: '99%' },
        { label: 'Response', value: 'German' },
      ],
    }),
    createActivityEvent('customer', 'Searching customers', 'hans.muller@web.de', ShopifyIcon, {
      title: 'Searching customers',
      type: 'customer',
      details: [],
      customerName: 'Hans Müller',
      customerEmail: 'hans.muller@web.de',
      customerAddress: 'Berliner Str. 42, 10115 Berlin',
      totalOrders: 2,
      totalSpent: '€189.00',
    }),
    createActivityEvent('order', 'Getting order', 'Order #DE78234', ShopifyIcon, {
      title: 'Getting order',
      type: 'order',
      details: [],
      orderNumber: '#DE78234',
      orderStatus: 'Paid',
      fulfillmentStatus: 'Shipped',
      orderDate: 'Jan 11, 2026',
      orderTotal: '€89.00',
    }),
    createActivityEvent('track', 'Tracking parcel', 'DHL - In transit', ShopifyIcon, {
      title: 'Tracking parcel',
      type: 'tracking',
      details: [],
      trackingNumber: 'DE78234-DHL',
      carrier: 'DHL',
      trackingStatus: 'IN_TRANSIT',
      trackingEvents: [
        { description: 'In transit to destination', location: 'Berlin', timestamp: 'Today, 14:00' },
        { description: 'Departed facility', location: 'Hamburg', timestamp: 'Yesterday, 22:00' },
      ],
    }, { pulse: true }),
  ],
}

export function MultilingualDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={multilingualData.customer.name}
        customerEmail={multilingualData.customer.email}
        customerMessage={multilingualData.customer.message}
        ticketNumber="53289"
        ticketSubject="Frage zu Bestellung #DE78234"
        draftResponse={multilingualData.draft}
        expandedEvents={multilingualData.expandedEvents}
        activityEvents={multilingualData.activityEvents}
        height={height}
        duration="3s"
        language="German"
      />
    )
  }

  return (
    <ChatDemo
      customerName={multilingualData.customer.name}
      customerMessage={multilingualData.customer.message}
      agentMessage={multilingualData.agent.message}
      expandedEvents={multilingualData.expandedEvents}
      activityEvents={multilingualData.activityEvents}
      height={height}
      duration="3s"
    />
  )
}

// =============================================================================
// 7. ORDER EDIT DEMO
// =============================================================================
const orderEditData = {
  customer: {
    name: 'Oliver',
    email: 'oliver.jensen@gmail.com',
    message: '<p>Hi! I just placed order #45678 but I accidentally selected the wrong delivery address. Can you change it to Nørrebrogade 15, 2200 København N?</p>',
  },
  agent: {
    message: '<p>Hi Oliver!</p><p>No problem! I\'ve updated the delivery address on order #45678 to:</p><p>Nørrebrogade 15<br/>2200 København N</p><p>Your order will be shipped to the new address. Is there anything else I can help you with?</p>',
  },
  draft: '<p>Hi Oliver!</p><p>No problem! I\'ve updated the delivery address on order #45678 to:</p><p>Nørrebrogade 15<br/>2200 København N</p><p>Your order will be shipped to the new address. Is there anything else I can help you with?</p>',
  expandedEvents: [
    {
      id: 'edit',
      title: 'Updating order',
      icon: ShopifyIcon,
      iconBg: true,
      summary: 'Address changed',
      eventData: {
        title: 'Updating order',
        type: 'order' as const,
        details: [
          { label: 'Order', value: '#45678' },
          { label: 'Field', value: 'Shipping address' },
          { label: 'Status', value: 'Updated' },
        ],
        orderNumber: '#45678',
        orderStatus: 'Paid',
        fulfillmentStatus: 'Unfulfilled',
      },
    },
  ],
  activityEvents: [
    createActivityEvent('customer', 'Searching customers', 'oliver.jensen@gmail.com', ShopifyIcon, {
      title: 'Searching customers',
      type: 'customer',
      details: [],
      customerName: 'Oliver Jensen',
      customerEmail: 'oliver.jensen@gmail.com',
      totalOrders: 8,
      totalSpent: '€723.00',
    }),
    createActivityEvent('order', 'Getting order', 'Order #45678', ShopifyIcon, {
      title: 'Getting order',
      type: 'order',
      details: [],
      orderNumber: '#45678',
      orderStatus: 'Paid',
      fulfillmentStatus: 'Unfulfilled',
      orderDate: 'Jan 19, 2026',
      orderTotal: '€156.00',
    }),
    createActivityEvent('verify', 'Verifying order status', 'Not yet shipped', WilmoIcon, {
      title: 'Verifying order status',
      type: 'generic',
      details: [
        { label: 'Fulfillment', value: 'Unfulfilled' },
        { label: 'Editable', value: 'Yes' },
      ],
    }),
    createActivityEvent('edit', 'Updating address', 'Nørrebrogade 15, 2200 KBH N', ShopifyIcon, {
      title: 'Updating order',
      type: 'order',
      details: [
        { label: 'Order', value: '#45678' },
        { label: 'Field', value: 'Shipping address' },
        { label: 'Old Address', value: 'Østerbrogade 42, 2100 KBH Ø' },
        { label: 'New Address', value: 'Nørrebrogade 15, 2200 KBH N' },
        { label: 'Status', value: 'Updated' },
      ],
      orderNumber: '#45678',
      orderStatus: 'Paid',
      fulfillmentStatus: 'Unfulfilled',
    }, { pulse: true }),
  ],
}

export function OrderEditDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={orderEditData.customer.name}
        customerEmail={orderEditData.customer.email}
        customerMessage={orderEditData.customer.message}
        ticketNumber="53312"
        ticketSubject="Change address on order #45678"
        draftResponse={orderEditData.draft}
        expandedEvents={orderEditData.expandedEvents}
        activityEvents={orderEditData.activityEvents}
        height={height}
        duration="4s"
      />
    )
  }

  return (
    <ChatDemo
      customerName={orderEditData.customer.name}
      customerMessage={orderEditData.customer.message}
      agentMessage={orderEditData.agent.message}
      expandedEvents={orderEditData.expandedEvents}
      activityEvents={orderEditData.activityEvents}
      height={height}
      duration="4s"
    />
  )
}

// =============================================================================
// 8. IN STOCK QUESTION DEMO
// =============================================================================
const inStockData = {
  customer: {
    name: 'Ida',
    email: 'ida.petersen@icloud.com',
    message: '<p>Hi, I\'ve been waiting for the Cashmere Sweater in size S to come back in stock. Do you know when it will be available?</p>',
  },
  agent: {
    message: '<p>Hi Ida!</p><p>Great news! The Cashmere Sweater in size S is back in stock as of today. We have 6 units available.</p><p>Would you like me to reserve one for you? They tend to sell out quickly!</p>',
  },
  draft: '<p>Hi Ida!</p><p>Great news! The Cashmere Sweater in size S is back in stock as of today. We have 6 units available.</p><p>Would you like me to reserve one for you? They tend to sell out quickly!</p>',
  expandedEvents: [
    {
      id: 'inventory',
      title: 'Checking inventory',
      icon: ShopifyIcon,
      iconBg: true,
      summary: 'Size S - 6 in stock',
      eventData: {
        title: 'Checking inventory',
        type: 'generic' as const,
        details: [
          { label: 'Product', value: 'Cashmere Sweater' },
          { label: 'Size S', value: '6 in stock' },
          { label: 'Restocked', value: 'Today' },
        ],
      },
    },
  ],
  activityEvents: [
    createActivityEvent('customer', 'Searching customers', 'ida.petersen@icloud.com', ShopifyIcon, {
      title: 'Searching customers',
      type: 'customer',
      details: [],
      customerName: 'Ida Petersen',
      customerEmail: 'ida.petersen@icloud.com',
      totalOrders: 3,
      totalSpent: '€412.00',
    }),
    createActivityEvent('product', 'Getting product', 'Cashmere Sweater', ShopifyIcon, {
      title: 'Getting product',
      type: 'generic',
      details: [
        { label: 'Product', value: 'Cashmere Sweater' },
        { label: 'Price', value: '€199.00' },
        { label: 'Material', value: '100% Cashmere' },
      ],
    }),
    createActivityEvent('inventory', 'Checking inventory', 'Size S - 6 available', ShopifyIcon, {
      title: 'Checking inventory',
      type: 'generic',
      details: [
        { label: 'Product', value: 'Cashmere Sweater' },
        { label: 'Size XS', value: '0 (out of stock)' },
        { label: 'Size S', value: '6 in stock' },
        { label: 'Size M', value: '12 in stock' },
        { label: 'Size L', value: '8 in stock' },
        { label: 'Restocked', value: 'Today' },
      ],
    }),
    createActivityEvent('restock', 'Checking restock date', 'Restocked today', WilmoIcon, {
      title: 'Checking restock date',
      type: 'generic',
      details: [
        { label: 'Last Restock', value: 'Today, 09:00' },
        { label: 'Units Added', value: '6 (size S)' },
      ],
    }, { pulse: true }),
  ],
}

export function InStockDemo({ variant = 'chat', height }: ScenarioDemoProps) {
  if (variant === 'email') {
    return (
      <EmailDemo
        customerName={inStockData.customer.name}
        customerEmail={inStockData.customer.email}
        customerMessage={inStockData.customer.message}
        ticketNumber="53325"
        ticketSubject="Cashmere Sweater availability"
        draftResponse={inStockData.draft}
        expandedEvents={inStockData.expandedEvents}
        activityEvents={inStockData.activityEvents}
        height={height}
        duration="2s"
      />
    )
  }

  return (
    <ChatDemo
      customerName={inStockData.customer.name}
      customerMessage={inStockData.customer.message}
      agentMessage={inStockData.agent.message}
      expandedEvents={inStockData.expandedEvents}
      activityEvents={inStockData.activityEvents}
      height={height}
      duration="2s"
    />
  )
}
