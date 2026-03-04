// Types
export * from './types'

// Event Cards
export {
  ShopifyIcon,
  WilmoIcon,
  ReversioIcon,
  PostNordIcon,
  GLSIcon,
  DAOIcon,
  BringIcon,
  OrderEventCard,
  CustomerEventCard,
  TrackingEventCard,
  TicketEventCard,
  GenericEventCard,
  EventCard,
} from './event-cards'

// Shared Components
export {
  BrowserChrome,
  GreenThinkingIndicator,
  ActivityTimelineItem,
  EventDialog,
  SimpleStepCard,
  // Typed Step Cards
  TrackingStepCard,
  OrderStepCard,
  CustomerStepCard,
  RefundStepCard,
  CancellationStepCard,
  ReturnStepCard,
  GenericStepCard,
  TypedStepCard,
  // Chat components
  CustomerBubble,
  AgentBubble,
  DraftEmailComposer,
  DraftChatComposer,
  ApprovalCard,
  ActivityPanel,
} from './shared'

// Chat Demo
export { ChatDemo, OrderCancellationDemo, TrackingInquiryDemo } from './chat-demo'

// Email Demo
export { EmailDemo, RefundInquiryDemo, OutOfStockInquiryDemo, LateReturnRequestDemo } from './email-demo'

// Reusable Scenario Demos (support both chat and email variants)
export {
  OrderTrackingDemo,
  ReturnDemo,
  RefundDemo,
  ProductQuestionsDemo,
  CancellationDemo,
  HandoverDemo,
  MultilingualDemo,
  OrderEditDemo,
  InStockDemo,
  type DemoVariant,
  type ScenarioDemoProps,
} from './scenarios'
