# Demo Knowledge File

This document contains everything needed to create demo visualizations for Wilmo. Reference this file when creating interactive demos that showcase the platform's capabilities.

---

## Quick Summary

To create a demo:
1. Use a pre-built scenario demo from `/components/demo/scenarios.tsx` (recommended)
2. Or create a custom demo using `ChatDemo` or `EmailDemo` base components
3. All components are exported from `/components/demo/index.ts`

---

## Available Components

### Scenario Demos (Recommended)

Pre-built demos that support both `chat` and `email` variants:

```typescript
import {
  // Scenario demos - each supports variant="chat" or variant="email"
  OrderTrackingDemo,     // "Where is my order?" - tracking timeline
  ReturnDemo,            // Return request with return label generation
  RefundDemo,            // Simple Shopify refund (duplicate charge scenario)
  ProductQuestionsDemo,  // Sizing, compatibility, stock questions
  CancellationDemo,      // Order cancellation request
  HandoverDemo,          // Escalation requiring human approval (shows ApprovalCard + DraftComposer)
  MultilingualDemo,      // German customer inquiry with German response
  OrderEditDemo,         // Change delivery address on unfulfilled order
  InStockDemo,           // Product availability inquiry

  // Types
  type DemoVariant,      // 'chat' | 'email'
  type ScenarioDemoProps,
} from '@/components/demo'
```

### Base Demo Components

For custom scenarios:

```typescript
import {
  ChatDemo,              // Chat interface with thinking indicator + activity panel
  EmailDemo,             // Email interface with draft composer + approval flow

  // Legacy pre-configured demos (still available but less flexible)
  OrderCancellationDemo, // Customer cancels order (chat)
  TrackingInquiryDemo,   // Customer asks where order is (chat)
  RefundInquiryDemo,     // Customer asks about refund (email)
  OutOfStockInquiryDemo, // Product out of stock scenario (email)
  LateReturnRequestDemo, // Return past deadline (email)
} from '@/components/demo'
```

### Event Cards

Cards that display detailed information in modals:

```typescript
import {
  EventCard,           // Auto-selects card type based on event.type
  OrderEventCard,      // Order details with line items
  CustomerEventCard,   // Customer profile with order history
  TrackingEventCard,   // Shipment tracking with event timeline
  TicketEventCard,     // Support ticket information
  GenericEventCard,    // Flexible for any data
} from '@/components/demo'
```

### Shared UI Components

Building blocks for demos:

```typescript
import {
  // Layout
  BrowserChrome,          // Browser window mockup frame
  ActivityPanel,          // Sidebar with full activity timeline (320px on desktop, full-width overlay on mobile)

  // Indicators
  GreenThinkingIndicator, // AI thinking animation with "Thought for X" display (uses primary color, not green)

  // Timeline
  ActivityTimelineItem,   // Single timeline event with optional pulse animation

  // Dialogs
  EventDialog,            // Modal for showing event details

  // Step Cards (inline)
  SimpleStepCard,         // Basic step card for expanded view
  TypedStepCard,          // Auto-selects appropriate card based on event type

  // Typed Step Cards (specialized)
  TrackingStepCard,       // Carrier tracking display
  OrderStepCard,          // Order summary
  CustomerStepCard,       // Customer profile
  RefundStepCard,         // Refund processing
  CancellationStepCard,   // Order cancellation
  ReturnStepCard,         // Return creation
  GenericStepCard,        // Flexible label/value pairs

  // Chat bubbles
  CustomerBubble,         // Customer chat message (left-aligned)
  AgentBubble,            // AI agent chat message (right-aligned)

  // Composers
  DraftEmailComposer,     // Email draft editor with To/Cc/Bcc header
  DraftChatComposer,      // Chat draft editor for handover scenarios

  // Approval
  ApprovalCard,           // Approval workflow card with Approve/Reject buttons
} from '@/components/demo'
```

### Integration Icons

Brand icons for integrations:

```typescript
import {
  ShopifyIcon,     // Shopify logo
  WilmoIcon,       // Wilmo logo
  ReversioIcon,    // Reversio (returns)
  PostNordIcon,    // PostNord carrier
  GLSIcon,         // GLS carrier
  DAOIcon,         // DAO carrier
  BringIcon,       // Bring carrier
} from '@/components/demo/event-cards'
```

### Lightning Indicator

Circular AI thinking indicator:

```typescript
import { LightningIndicator } from '@/components/ui/lightning-icon'

// Circular indicator with pulse animation
<LightningIndicator size="md" pulse={true} />

// Sizes: sm, md, lg
// pulse: boolean - show pulse animation
```

---

## Type Definitions

### EventType

```typescript
type EventType = 'order' | 'customer' | 'tracking' | 'ticket' | 'generic'
```

### EventData

```typescript
interface EventData {
  title: string
  type?: EventType
  details: { label: string; value: string }[]

  // Order-specific
  orderNumber?: string
  orderStatus?: string
  fulfillmentStatus?: string
  customerEmail?: string
  orderDate?: string
  orderTotal?: string
  lineItems?: { title: string; quantity: number; price: string }[]

  // Customer-specific
  customerName?: string
  customerAddress?: string
  totalOrders?: number
  totalSpent?: string

  // Tracking-specific
  trackingNumber?: string
  carrier?: string
  trackingStatus?: string
  trackingEvents?: { description: string; location: string; timestamp: string }[]

  // Ticket-specific
  ticketNumber?: string
  ticketSubject?: string
  ticketStatus?: string
  ticketCreated?: string
  previousStatus?: string
}
```

### ActivityEvent

```typescript
interface ActivityEvent {
  id: string
  title: string
  subtitle?: string
  icon: React.ComponentType<{ className?: string }>
  iconBg?: boolean    // Use icon's own background (true for branded icons)
  pulse?: boolean     // Show AI thinking pulse animation
  eventData: EventData
}
```

### ScenarioDemoProps

```typescript
type DemoVariant = 'chat' | 'email'

interface ScenarioDemoProps {
  variant?: DemoVariant  // Default: 'chat'
  height?: string        // Default varies by scenario
}
```

### ChatDemoProps

```typescript
interface ChatDemoProps {
  customerName?: string        // Default: 'Anna'
  customerMessage?: string     // HTML string
  agentMessage?: string        // HTML string
  expandedEvents?: Array<{     // Events shown as inline step cards
    id: string
    title: string
    icon: React.ComponentType<{ className?: string }>
    iconBg?: boolean
    summary: string
    eventData: EventData
  }>
  activityEvents?: ActivityEvent[]  // Full timeline in side panel
  height?: string                   // Default: '500px'
  duration?: string                 // Default: '97s'
  showAutopilot?: boolean           // Default: true - shows "Autopilot" text

  // Handover options (for human approval scenarios)
  showApproval?: boolean            // Show approval card instead of step cards
  approvalData?: {
    title: string
    ticketNumber?: string
    ticketSubject?: string
    fieldsUpdated?: string[]
  }
  draftResponse?: string            // Show editable DraftChatComposer instead of AgentBubble
}
```

### EmailDemoProps

```typescript
interface EmailDemoProps {
  customerName?: string
  customerEmail?: string
  customerMessage?: string           // HTML string
  ticketNumber?: string
  ticketSubject?: string
  draftResponse?: string             // HTML string for email draft
  expandedEvents?: Array<{           // Events shown as inline step cards
    id: string
    title: string
    icon: React.ComponentType<{ className?: string }>
    iconBg?: boolean
    summary: string
    eventData: EventData
  }>
  activityEvents?: ActivityEvent[]
  height?: string                    // Default: '600px'
  duration?: string                  // Default: '1m 37s'
  language?: string                  // Default: 'English' - shown in composer footer

  // Handover options
  showApproval?: boolean             // Show ApprovalCard + DraftEmailComposer
  approvalData?: {
    title: string
    ticketNumber?: string
    ticketSubject?: string
    fieldsUpdated?: string[]
  }
}
```

---

## Using Scenario Demos

Scenario demos are the easiest way to add demos to pages. Each supports both `chat` and `email` variants:

```tsx
import { OrderTrackingDemo, HandoverDemo, MultilingualDemo } from '@/components/demo'

// Chat variant (default)
<OrderTrackingDemo variant="chat" height="500px" />

// Email variant
<OrderTrackingDemo variant="email" height="550px" />

// Handover with approval card and draft composer
<HandoverDemo variant="chat" height="500px" />
<HandoverDemo variant="email" height="550px" />

// Multilingual (German example)
<MultilingualDemo variant="chat" height="500px" />
```

### Available Scenario Demos

| Component | Use Case | Key Features |
|-----------|----------|--------------|
| `OrderTrackingDemo` | "Where is my order?" | PostNord tracking timeline, carrier info |
| `ReturnDemo` | Return with label | Policy check, Reversio label generation |
| `RefundDemo` | Simple refund | Duplicate charge detection, Shopify refund |
| `ProductQuestionsDemo` | Sizing/stock questions | Product lookup, inventory check, size guide |
| `CancellationDemo` | Cancel order | Order lookup, cancellation with restock |
| `HandoverDemo` | Human approval needed | ApprovalCard, DraftComposer, VIP customer handling |
| `MultilingualDemo` | Non-English inquiry | Language detection, German response |
| `OrderEditDemo` | Change address | Order verification, address update |
| `InStockDemo` | Stock availability | Inventory check, restock info |

### Scenario Data Structure

Each scenario demo contains:
- `customer`: name, email, message
- `agent`: response message (for chat variant)
- `draft`: draft response (for email variant)
- `expandedEvents`: step cards shown inline
- `activityEvents`: full timeline in side panel
- `approval`: (handover only) approval card data

---

## Creating a Custom Chat Demo

```tsx
"use client"

import { ChatDemo, ShopifyIcon, PostNordIcon, WilmoIcon } from '@/components/demo'

export function MyCustomDemo() {
  return (
    <ChatDemo
      customerName="Customer Name"
      customerMessage="<p>The customer's question goes here</p>"
      agentMessage="<p>The AI agent's response goes here</p>"
      expandedEvents={[
        {
          id: 'action1',
          title: 'Action taken',
          icon: ShopifyIcon,
          iconBg: true,
          summary: 'Brief summary',
          eventData: {
            title: 'Action taken',
            type: 'order',
            details: [{ label: 'Status', value: 'Completed' }],
            orderNumber: '#12345',
            orderStatus: 'Cancelled',
          },
        },
      ]}
      activityEvents={[
        {
          id: 'step1',
          title: 'Searching orders',
          subtitle: 'Order #12345',
          icon: ShopifyIcon,
          iconBg: true,
          eventData: { title: 'Searching', type: 'order', details: [] },
        },
        {
          id: 'step2',
          title: 'Taking action',
          subtitle: 'Order cancelled',
          icon: ShopifyIcon,
          iconBg: true,
          pulse: true,  // Shows AI thinking animation on this step
          eventData: { title: 'Action', type: 'order', details: [] },
        },
      ]}
      duration="15s"
      height="500px"
    />
  )
}
```

---

## Creating a Handover Demo

For scenarios requiring human approval:

```tsx
"use client"

import { ChatDemo, WilmoIcon, ShopifyIcon } from '@/components/demo'

export function MyHandoverDemo() {
  return (
    <ChatDemo
      customerName="Frederik"
      customerMessage="<p>I want compensation for my bad experience!</p>"
      showAutopilot={false}           // Don't show "Autopilot" text
      showApproval={true}             // Show approval card
      approvalData={{
        title: 'Compensation Approval',
        ticketNumber: '53301',
        ticketSubject: 'Compensation request',
        fieldsUpdated: ['Store credit: €50'],
      }}
      draftResponse="<p>Hi Frederik, I'd like to offer you €50 store credit...</p>"
      expandedEvents={[]}             // Empty - approval card replaces step cards
      activityEvents={[
        {
          id: 'sentiment',
          title: 'Analyzing sentiment',
          subtitle: 'Negative - frustrated',
          icon: WilmoIcon,
          iconBg: true,
          eventData: { title: 'Sentiment', type: 'generic', details: [] },
        },
        {
          id: 'draft',
          title: 'Drafting response',
          subtitle: 'Awaiting approval',
          icon: WilmoIcon,
          iconBg: true,
          pulse: true,
          eventData: { title: 'Draft', type: 'generic', details: [] },
        },
      ]}
      duration="12s"
      height="500px"
    />
  )
}
```

---

## Using Typed Step Cards

Pre-styled inline step cards for specific event types:

```typescript
import {
  TrackingStepCard,
  OrderStepCard,
  CustomerStepCard,
  RefundStepCard,
  CancellationStepCard,
  ReturnStepCard,
  GenericStepCard,
  TypedStepCard,
  PostNordIcon,
  ShopifyIcon,
  ReversioIcon,
} from '@/components/demo'

// Tracking card
<TrackingStepCard
  carrier="PostNord"
  trackingNumber="4521-DK-12345"
  status="Out for delivery"
  icon={PostNordIcon}
  onClick={() => showDetails()}
/>

// Order card
<OrderStepCard
  orderNumber="#12345678"
  status="Paid"
  total="€89.00"
  icon={ShopifyIcon}
/>

// Customer card
<CustomerStepCard
  name="Anna Larsen"
  email="anna@example.com"
  orderCount={5}
  totalSpent="€423.00"
/>

// Refund card
<RefundStepCard
  amount="€156.00"
  orderNumber="#91234"
  status="Processing"
  icon={ShopifyIcon}
/>

// Cancellation card
<CancellationStepCard
  orderNumber="#12345678"
  refundAmount="€89.00"
  icon={ShopifyIcon}
/>

// Return card
<ReturnStepCard
  orderNumber="#78234"
  returnType="Full refund"
  hasLabel={true}
  icon={ReversioIcon}
/>

// Generic card (flexible)
<GenericStepCard
  title="Checking policy"
  details={[
    { label: 'Status', value: 'Eligible' },
    { label: 'Window', value: '30 days' },
  ]}
  icon={WilmoIcon}
/>

// Auto-selecting card (based on eventData.type)
<TypedStepCard
  event={{
    id: 'track',
    title: 'Tracking parcel',
    icon: PostNordIcon,
    iconBg: true,
    summary: 'Out for delivery',
    eventData: {
      title: 'Tracking',
      type: 'tracking',
      details: [],
      carrier: 'PostNord',
      trackingNumber: '4521-DK-12345',
      trackingStatus: 'OUT_FOR_DELIVERY',
    },
  }}
  onClick={() => handleClick()}
/>
```

---

## Common Scenarios (Custom)

### Order Cancellation
- Customer asks to cancel
- AI searches orders, finds order, cancels, updates ticket
- Use `OrderEventCard` for order details
- Use `CancellationStepCard` for inline display

### Tracking Inquiry
- Customer asks "where is my order"
- AI searches customer, finds order, checks tracking
- Use `TrackingEventCard` for shipment timeline
- Use `TrackingStepCard` with carrier icon (PostNordIcon, GLSIcon, etc.)

### Refund Request
- Customer asks about refund
- AI checks order status, processes refund
- Show email approval flow if needed
- Use `RefundStepCard` for inline display

### Return Request
- Customer wants to return
- AI checks return window, creates return label
- Show policy information
- Use `ReturnStepCard` with ReversioIcon

### Handover to Human
- Complex issue requiring human approval
- Show `ApprovalCard` with Approve/Reject buttons
- Use `DraftChatComposer` or `DraftEmailComposer` for editable draft
- Set `showApproval={true}` and `showAutopilot={false}`

---

## Design Guidelines

### Colors
- Use `bg-primary` for AI/brand elements (NOT green)
- Use `text-primary` for highlights
- Only use green for semantic success states (checkmarks, resolved badges)

### Animations
- `GreenThinkingIndicator` pulses to show AI is working (uses primary color despite the name)
- Timeline items animate in with stagger
- Use `pulse: true` on the key action in activityEvents

### Layout
- `BrowserChrome` provides the window frame
- Main content flexes, ActivityPanel is fixed width (320px on desktop)
- Mobile: ActivityPanel overlays as full-width

### Composers
- `DraftEmailComposer`: Shows To/Cc/Bcc header, language indicator, "Send Email" button
- `DraftChatComposer`: Simpler layout with "Send Message" button
- Both are editable textareas that convert HTML to plain text

---

## File Locations Summary

| What | Where |
|------|-------|
| Demo components | `/components/demo/` |
| Type definitions | `/components/demo/types.ts` |
| Shared components | `/components/demo/shared.tsx` |
| Event cards | `/components/demo/event-cards.tsx` |
| Chat demo | `/components/demo/chat-demo.tsx` |
| Email demo | `/components/demo/email-demo.tsx` |
| Scenario demos | `/components/demo/scenarios.tsx` |
| Main exports | `/components/demo/index.ts` |
| Lightning indicator | `/components/ui/lightning-icon.tsx` |
