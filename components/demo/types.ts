// Event types that can be displayed in dialogs and timelines
export type EventType = 'order' | 'customer' | 'tracking' | 'ticket' | 'generic'

export interface EventData {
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

export interface ActivityEvent {
  id: string
  title: string
  subtitle?: string
  icon: React.ComponentType<{ className?: string }>
  iconBg?: boolean
  pulse?: boolean
  eventData: EventData
}

export interface Message {
  id: string
  body: string
  is_ai: boolean
  is_internal: boolean
  message_type: 'contact' | 'agent'
  contact_id?: string
  contact?: {
    id: string
    first_name: string
    last_name: string
    email: string
  }
  sent_at: string
  created_at: string
  from_email?: string
}

export interface Ticket {
  id: string
  ticket_number: number
  subject: string
  status: 'open' | 'pending' | 'resolved' | 'closed'
  contact_id: string
  contact: {
    id: string
    first_name: string
    last_name: string
    email: string
  }
}

export interface Scenario {
  ticket: Ticket
  messages: Message[]
  draftResponse?: string
  agentRun: {
    id: string
    status: 'completed' | 'in_progress' | 'awaiting_approval'
    created_at: string
    ended_at: string | null
    tool_calls: { id: string; tool_key: string; status: string }[]
  }
}
