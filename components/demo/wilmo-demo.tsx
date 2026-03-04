'use client'

import React, { createContext, useContext, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUp,
  Paperclip,
  Info,
  ChevronRight,
  Zap,
  MessageSquare,
  Lock,
  Mail,
  User,
  Loader2,
  Check,
  ChevronDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { sanitizeHtml } from '@/lib/utils'

// ============================================================================
// MOCK DATA
// ============================================================================

const MOCK_TICKET = {
  id: 'ticket-001',
  ticket_number: 1234,
  subject: 'Order #45892 - Missing item in delivery',
  status: 'open' as const,
  contact_id: 'contact-001',
  contact: {
    id: 'contact-001',
    first_name: 'Emma',
    last_name: 'Jensen',
    email: 'emma.jensen@example.com',
  },
  detected_language: 'da',
  assigned_user_id: null,
  is_spam: false,
  created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
}

const MOCK_MESSAGES = [
  {
    id: 'msg-001',
    body: '<p>Hi there,</p><p>I received my order #45892 today but one of the items is missing. I ordered 3 items but only received 2. The missing item is the "Premium Wireless Headphones" (SKU: WH-2024).</p><p>Could you please look into this and let me know how we can resolve it?</p><p>Best regards,<br/>Emma</p>',
    subject: 'Missing item in my order',
    is_ai: false,
    is_internal: false,
    message_type: 'contact' as 'contact' | 'agent_reply' | 'internal_note',
    contact_id: 'contact-001',
    contact: MOCK_TICKET.contact,
    sent_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    detected_language: 'en',
    from_email: 'emma.jensen@example.com',
  },
  {
    id: 'msg-002',
    body: '<p>Hi Emma,</p><p>Thank you for reaching out! I\'m sorry to hear about the missing item in your order.</p><p>I\'ve checked your order #45892 and I can confirm that the "Premium Wireless Headphones" (SKU: WH-2024) should have been included. I\'ve initiated a replacement shipment for you, which will be sent out today via express delivery.</p><p>You should receive a tracking number within the next 2 hours. The headphones should arrive within 2-3 business days.</p><p>Is there anything else I can help you with?</p><p>Best regards,<br/>Wilmo Support</p>',
    subject: null,
    is_ai: true,
    is_internal: false,
    message_type: 'agent_reply' as 'contact' | 'agent_reply' | 'internal_note',
    contact_id: null,
    sent_at: new Date(Date.now() - 3500000).toISOString(),
    created_at: new Date(Date.now() - 3500000).toISOString(),
    detected_language: 'en',
    created_by_user_id: null,
  },
  {
    id: 'msg-003',
    body: '<p>Customer verified via Shopify order lookup. Replacement initiated via Webshipper.</p>',
    subject: null,
    is_ai: false,
    is_internal: true,
    message_type: 'internal_note' as 'contact' | 'agent_reply' | 'internal_note',
    contact_id: null,
    sent_at: new Date(Date.now() - 3400000).toISOString(),
    created_at: new Date(Date.now() - 3400000).toISOString(),
    detected_language: 'en',
    created_by_user_id: 'user-001',
  },
  {
    id: 'msg-004',
    body: '<p>That\'s wonderful, thank you so much for the quick response! I really appreciate you resolving this so quickly.</p><p>No other questions for now.</p><p>Thanks again!</p>',
    subject: null,
    is_ai: false,
    is_internal: false,
    message_type: 'contact' as 'contact' | 'agent_reply' | 'internal_note',
    contact_id: 'contact-001',
    contact: MOCK_TICKET.contact,
    sent_at: new Date(Date.now() - 1800000).toISOString(),
    created_at: new Date(Date.now() - 1800000).toISOString(),
    detected_language: 'en',
    from_email: 'emma.jensen@example.com',
  },
]

const MOCK_AGENT_RUN = {
  id: 'run-001',
  ticket_id: 'ticket-001',
  status: 'completed' as 'completed' | 'in_progress' | 'queued',
  created_at: new Date(Date.now() - 3550000).toISOString(),
  ended_at: new Date(Date.now() - 3510000).toISOString(),
  error: null,
  error_type: null,
  enable_autopilot: false,
  retries: 0,
  ticket_simulation_id: null,
  tool_calls: [
    {
      id: 'tc-001',
      tool_key: 'shopify_get_orders',
      args: { customer_email: 'emma.jensen@example.com' },
      result: { orders: [{ id: '45892', status: 'fulfilled' }] },
      status: 'completed' as const,
      created_at: new Date(Date.now() - 3540000).toISOString(),
      requires_approval: false,
    },
  ],
}

// ============================================================================
// MOCK CONTEXT
// ============================================================================

interface MockContextValue {
  data: {
    ticket: typeof MOCK_TICKET | null
    messages: typeof MOCK_MESSAGES
    agentRuns: (typeof MOCK_AGENT_RUN)[]
    isLoading: boolean
    error: Error | null
    hasNextPage: boolean
    isFetchingNextPage: boolean
    fetchNextPage: () => void
  }
  layout: {
    isRightPanelOpen: boolean
    isInfoPanelOpen: boolean
    activeAgentRunId: string | null
    isScrolled: boolean
    composerHeight: number
    highlightedToolCallId: string | null
    openRightPanel: (agentRunId: string) => void
    closeRightPanel: () => void
    toggleRightPanel: () => void
    toggleInfoPanel: () => void
    setIsScrolled: (scrolled: boolean) => void
    setComposerHeight: (height: number) => void
    scrollToToolCall: (toolCallId: string) => void
    clearHighlight: () => void
  }
  composer: {
    messageType: 'agent_reply' | 'internal_note' | 'agent_external' | 'prompt'
    draftContent: string
    subject: string
    setMessageType: (type: 'agent_reply' | 'internal_note' | 'agent_external' | 'prompt') => void
    setDraftContent: (content: string) => void
    setSubject: (subject: string) => void
    isSubmitting: boolean
    isAutoSaving: boolean
    isDraftLoading: boolean
    recipients: { to_emails: string[]; cc_emails: string[]; bcc_emails: string[] }
    setRecipients: (recipients: { to_emails: string[]; cc_emails: string[]; bcc_emails: string[] }) => void
    translation: {
      isEnabled: boolean
      targetLanguage: string | null
      ticketDetectedLanguage: string | null
      setTargetLanguage: (language: string | null) => void
    }
    attachments: {
      items: never[]
      pendingUploads: never[]
      isUploading: boolean
      handleFileSelect: (files: File[]) => Promise<void>
      removeAttachment: (attachmentId: string) => Promise<void>
    }
  }
  presence: {
    currentTicketViewers: { userId: string; name: string; email: string }[]
    presenceByTicketId: Record<string, { userId: string; name: string; email: string }[]>
  }
  actions: {
    sendMessage: (payload: unknown) => Promise<void>
    approveTool: (toolCallId: string) => Promise<void>
    rejectTool: (toolCallId: string) => Promise<void>
    cancelAgentRun: () => Promise<void>
    retryAgentRun: (agentRunId: string) => Promise<void>
  }
}

const MockContext = createContext<MockContextValue | undefined>(undefined)

function useMockContext() {
  const context = useContext(MockContext)
  if (!context) {
    throw new Error('useMockContext must be used within MockProvider')
  }
  return context
}

// ============================================================================
// MESSAGE STYLES
// ============================================================================

const MESSAGE_STYLES = {
  agent_reply: {
    label: 'Reply to customer',
    bgClass: 'bg-white',
    borderClass: 'border-gray-200',
    textClass: 'text-gray-900',
    icon: MessageSquare,
    sendButtonClass: 'bg-gray-900 hover:bg-gray-800 text-white',
  },
  agent_external: {
    label: 'External email',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-300 border-2',
    textClass: 'text-emerald-950',
    icon: Mail,
    sendButtonClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  internal_note: {
    label: 'Internal note',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-300 border-2',
    textClass: 'text-amber-950',
    icon: Lock,
    sendButtonClass: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  prompt: {
    label: 'Prompt AI',
    bgClass: 'bg-purple-50',
    borderClass: 'border-purple-200 border-2',
    textClass: 'text-gray-900',
    icon: Zap,
    sendButtonClass: 'bg-purple-600 hover:bg-purple-700 text-white',
  },
  contact: {
    label: 'Customer',
    bgClass: 'bg-white',
    borderClass: 'border-transparent ring-1 ring-gray-200',
    textClass: 'text-gray-900',
    icon: User,
    sendButtonClass: 'bg-gray-900 hover:bg-gray-800 text-white',
  },
}

// ============================================================================
// COMPONENTS
// ============================================================================

function MockTicketHeader() {
  const { layout, data, presence } = useMockContext()
  const [copiedTicketNumber, setCopiedTicketNumber] = useState(false)

  const handleCopyTicketNumber = async () => {
    if (!data.ticket?.ticket_number) return
    await navigator.clipboard.writeText(`#${data.ticket.ticket_number}`)
    setCopiedTicketNumber(true)
    setTimeout(() => setCopiedTicketNumber(false), 2000)
  }

  const statusOptions = {
    open: { label: 'Open', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    resolved: { label: 'Resolved', color: 'bg-green-50 text-green-700 border-green-200' },
  }

  const currentStatus = statusOptions[data.ticket?.status || 'open']

  return (
    <div
      className={`
        flex h-12 items-center justify-between px-4 pt-2 transition-all duration-200
        ${layout.isScrolled ? 'border-b border-gray-200 bg-white' : 'bg-transparent'}
      `}
    >
      <div className="flex min-w-0 items-center gap-2 pr-2">
        {data.ticket && (
          <>
            <button
              onClick={handleCopyTicketNumber}
              className="group/ticket flex shrink-0 items-center gap-1 rounded px-1 py-0.5 text-xs text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
            >
              {copiedTicketNumber ? (
                <Check className="h-3 w-3 text-green-500 animate-in fade-in zoom-in" />
              ) : (
                '#'
              )}
              {data.ticket.ticket_number}
            </button>

            <Badge
              variant="outline"
              className={`flex w-fit items-center gap-0.5 !rounded-md !px-1.5 !py-0.5 !text-[10px] !font-medium ${currentStatus.color}`}
            >
              {currentStatus.label}
              <ChevronDown className="h-2 w-2 opacity-50" />
            </Badge>

            <Badge
              variant="outline"
              className="flex w-fit items-center gap-0.5 !rounded-md !px-1.5 !py-0.5 !text-[10px] !font-medium border-gray-200 bg-gray-50 text-gray-700"
            >
              <User className="h-2.5 w-2.5" />
              <span className="max-w-24 truncate">Unassigned</span>
              <ChevronDown className="h-2 w-2 opacity-50" />
            </Badge>

            <span className="min-w-0 flex-1 truncate text-sm font-medium text-gray-900">
              {data.ticket.subject || 'Untitled Ticket'}
            </span>
          </>
        )}
      </div>

      <div className="flex items-center gap-1">
        {presence.currentTicketViewers.length > 0 && (
          <div className="flex items-center gap-1">
            {presence.currentTicketViewers.slice(0, 3).map(viewer => (
              <div
                key={viewer.userId}
                className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-blue-100 text-xs text-blue-700 shadow-sm"
              >
                {viewer.name.charAt(0).toUpperCase()}
              </div>
            ))}
          </div>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={layout.toggleInfoPanel}
          className={`
            gap-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900
            ${layout.isInfoPanelOpen ? 'bg-gray-100 text-gray-900' : ''}
          `}
        >
          <Info className="h-4 w-4" />
          <span className="text-sm">Info</span>
        </Button>
      </div>
    </div>
  )
}

function MockCustomerBubble({ message }: { message: typeof MOCK_MESSAGES[0] }) {
  const contactName = message.contact?.first_name
    ? `${message.contact.first_name} ${message.contact.last_name || ''}`.trim()
    : message.from_email || 'Customer'

  const sentDate = message.sent_at ? new Date(message.sent_at) : null
  const timeAgo = sentDate ? getTimeAgo(sentDate) : ''

  const style = MESSAGE_STYLES.contact

  return (
    <div className="group -m-2 flex min-w-0 max-w-[85%] flex-col items-start gap-1 p-2">
      <div className="ml-1 flex items-center gap-2 opacity-70 transition-opacity group-hover:opacity-100">
        <span className="text-[11px] font-medium text-gray-400">
          {contactName} wrote {timeAgo && `${timeAgo} ago`}
        </span>
      </div>

      <div
        className={`relative w-full overflow-hidden rounded-[18px] px-4 py-3 shadow-sm ${style.bgClass} ${style.borderClass} border`}
      >
        <div
          className={`prose prose-sm max-w-none ${style.textClass}`}
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(message.body) }}
        />
      </div>
    </div>
  )
}

function MockAgentBubble({ message }: { message: typeof MOCK_MESSAGES[0] }) {
  const isAI = message.is_ai
  const senderName = isAI ? 'Wilmo' : 'Agent'
  const sentDate = message.sent_at ? new Date(message.sent_at) : null
  const timeAgo = sentDate ? getTimeAgo(sentDate) : ''

  const style = MESSAGE_STYLES.agent_reply

  return (
    <div className="group -m-2 flex min-w-0 max-w-[85%] flex-col items-end gap-1 p-2">
      <div className="mr-1 flex items-center gap-1.5 opacity-70 transition-opacity group-hover:opacity-100">
        <span className="text-[11px] font-medium text-gray-400">
          {senderName} replied {timeAgo && `${timeAgo} ago`}
        </span>
      </div>

      <div
        className={`
          relative rounded-[18px] border px-4 py-3 shadow-sm transition-shadow
          ${style.bgClass} ${style.borderClass}
        `}
      >
        <div
          className={`prose prose-sm max-w-none ${style.textClass}`}
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(message.body) }}
        />
      </div>
    </div>
  )
}

function MockInternalNoteBubble({ message }: { message: typeof MOCK_MESSAGES[0] }) {
  const sentDate = message.sent_at ? new Date(message.sent_at) : null
  const timeAgo = sentDate ? getTimeAgo(sentDate) : ''

  const style = MESSAGE_STYLES.internal_note

  return (
    <div className="group -m-2 flex min-w-0 max-w-[85%] flex-col items-end gap-1 p-2">
      <div className="mr-1 flex items-center gap-1.5 opacity-70 transition-opacity group-hover:opacity-100">
        <Lock className="h-3 w-3 text-amber-600" />
        <span className="text-[11px] font-medium text-amber-600">
          Internal note {timeAgo && `${timeAgo} ago`}
        </span>
      </div>

      <div
        className={`
          relative rounded-[18px] border-2 px-4 py-3 shadow-sm
          ${style.bgClass} ${style.borderClass}
        `}
      >
        <div
          className={`prose prose-sm max-w-none ${style.textClass}`}
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(message.body) }}
        />
      </div>
    </div>
  )
}

function MockThinkingBubble({ run }: { run: typeof MOCK_AGENT_RUN }) {
  const { layout } = useMockContext()
  const isActive = layout.activeAgentRunId === run.id
  const isRunning = run.status === 'in_progress' || run.status === 'queued'

  const getThinkingDuration = () => {
    if (!run.ended_at) return '0s' // Still running, duration not displayed
    const start = new Date(run.created_at).getTime()
    const end = new Date(run.ended_at).getTime()
    const totalSeconds = Math.round((end - start) / 1000)

    if (totalSeconds >= 60) {
      const minutes = Math.floor(totalSeconds / 60)
      const seconds = totalSeconds % 60
      return seconds > 0 ? `${minutes}m ${seconds}s` : `${minutes}m`
    }
    return `${totalSeconds}s`
  }

  return (
    <div className="flex w-full flex-col items-end">
      <div className="flex items-center gap-2">
        <button
          onClick={() => layout.openRightPanel(run.id)}
          className={`
            group flex items-center gap-2 rounded-lg px-3 py-2 text-right transition-colors
            ${isActive ? 'bg-gray-100' : 'hover:bg-gray-50'}
          `}
        >
          <ChevronRight
            className={`
              h-4 w-4 transition-transform text-gray-400
              ${isActive ? 'rotate-90' : 'group-hover:-translate-x-0.5'}
            `}
          />

          <span className="text-xs text-gray-600">
            {isRunning ? 'Thinking...' : `Thought for ${getThinkingDuration()}`}
          </span>

          {isRunning ? (
            <Loader2 className="h-4 w-4 animate-spin text-purple-600" />
          ) : (
            <div
              className="flex h-4 w-4 items-center justify-center rounded-full"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
              }}
            >
              <Zap className="h-2.5 w-2.5 text-white" />
            </div>
          )}
        </button>
      </div>
    </div>
  )
}

function MockMessageItem({ message }: { message: typeof MOCK_MESSAGES[0] }) {
  const isFromContact = !!message.contact_id && !message.is_ai && message.message_type !== 'agent_reply'
  const isInternalNote = message.message_type === 'internal_note'
  const isOutgoing = !isFromContact

  let bubble: React.ReactNode
  if (isInternalNote) {
    bubble = <MockInternalNoteBubble message={message} />
  } else if (isFromContact) {
    bubble = <MockCustomerBubble message={message} />
  } else {
    bubble = <MockAgentBubble message={message} />
  }

  return (
    <div
      className={`group/email flex min-w-0 w-full items-start gap-2 ${isOutgoing ? 'justify-end' : 'justify-start'}`}
    >
      {bubble}
    </div>
  )
}

function MockChatStream() {
  const { data, layout } = useMockContext()

  const messageVariants = {
    initial: { opacity: 0, y: 20, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, scale: 0.98 },
  }

  // Merge messages and agent runs into a timeline
  const timelineItems = useMemo(() => {
    const items: Array<{
      type: 'message' | 'thinking'
      timestamp: string
      data: typeof MOCK_MESSAGES[0] | typeof MOCK_AGENT_RUN
    }> = []

    data.messages.forEach(msg => {
      if (msg.message_type === 'internal_note' && msg.is_ai) return
      items.push({
        type: 'message',
        timestamp: msg.sent_at || msg.created_at,
        data: msg,
      })
    })

    data.agentRuns.forEach(run => {
      items.push({
        type: 'thinking',
        timestamp: run.created_at,
        data: run,
      })
    })

    return items.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
  }, [data])

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-4">
      <div
        className="mx-auto flex w-full max-w-3xl flex-col gap-6 pt-14"
        style={{ paddingBottom: layout.composerHeight }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {timelineItems.map((item, index) => {
            if (item.type === 'thinking') {
              const run = item.data as typeof MOCK_AGENT_RUN
              return (
                <motion.div
                  key={`thinking-${run.id}`}
                  variants={messageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.25, delay: index === timelineItems.length - 1 ? 0.05 : 0 }}
                >
                  <MockThinkingBubble run={run} />
                </motion.div>
              )
            }

            const message = item.data as typeof MOCK_MESSAGES[0]
            return (
              <motion.div
                key={`msg-${message.id}`}
                variants={messageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.25, delay: index === timelineItems.length - 1 ? 0.05 : 0 }}
              >
                <MockMessageItem message={message} />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

function MockComposer() {
  const { composer } = useMockContext()
  const [editorContent, setEditorContent] = useState('')

  const activeStyle = MESSAGE_STYLES[composer.messageType]
  const hasContent = editorContent.trim().length > 0
  const canSend = hasContent && !composer.isSubmitting

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div
        className={`
          relative overflow-hidden rounded-3xl border transition-all duration-200
          ${activeStyle.bgClass} ${activeStyle.borderClass}
          shadow-sm
        `}
      >
        <div className="flex items-start gap-2 p-2">
          <div className="flex items-center gap-1 pt-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-900"
            >
              <Paperclip className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex-1">
            <textarea
              value={editorContent}
              onChange={(e) => setEditorContent(e.target.value)}
              placeholder="Ask anything"
              className={`
                w-full resize-none border-0 bg-transparent p-2 text-sm outline-none
                placeholder:text-gray-400 min-h-[80px]
                ${activeStyle.textClass}
              `}
            />
          </div>

          <div className="flex shrink-0 items-center gap-1 pt-2">
            <motion.div
              whileTap={canSend ? { scale: 0.9 } : undefined}
              whileHover={canSend ? { scale: 1.05 } : undefined}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <Button
                variant="ghost"
                size="icon"
                disabled={!canSend}
                className={`
                  h-9 w-9 rounded-full transition-all
                  ${canSend ? `${activeStyle.sendButtonClass} shadow-sm` : 'bg-gray-200 text-gray-400'}
                `}
              >
                <ArrowUp className="h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 px-3 py-2">
          <div className="flex items-center gap-2">
            <MockMessageTypeSelector
              value={composer.messageType}
              onChange={composer.setMessageType}
            />
          </div>
        </div>
      </div>

      <p className="mt-2 text-center text-xs text-gray-400">
        Wilmo can make mistakes. Please verify important information.
      </p>
    </div>
  )
}

function MockMessageTypeSelector({
  value,
  onChange,
}: {
  value: 'agent_reply' | 'internal_note' | 'agent_external' | 'prompt'
  onChange: (type: 'agent_reply' | 'internal_note' | 'agent_external' | 'prompt') => void
}) {
  const options = [
    { value: 'agent_reply' as const, label: 'Reply', icon: MessageSquare },
    { value: 'internal_note' as const, label: 'Note', icon: Lock },
    { value: 'agent_external' as const, label: 'External', icon: Mail },
    { value: 'prompt' as const, label: 'Prompt', icon: Zap },
  ]

  return (
    <div className="flex items-center gap-1">
      {options.map((option) => {
        const isActive = value === option.value
        return (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`
              flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors
              ${isActive ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}
            `}
          >
            <option.icon className="h-3.5 w-3.5" />
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

function MockInfoPanel() {
  const { layout, data } = useMockContext()

  if (!layout.isInfoPanelOpen) return null

  const contact = data.ticket?.contact

  return (
    <div className="w-80 shrink-0 border-l border-gray-200 bg-white">
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900">Contact Information</h3>
        <div className="mt-4 space-y-3">
          {contact && (
            <>
              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="text-sm text-gray-900">
                  {contact.first_name} {contact.last_name}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm text-gray-900">{contact.email}</p>
              </div>
            </>
          )}
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-gray-900">Integrations</h3>
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-green-100">
                <span className="text-xs font-bold text-green-700">S</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Shopify</p>
                <p className="text-xs text-gray-500">2 orders found</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MockActivityPanel() {
  const { layout, data } = useMockContext()

  if (!layout.isRightPanelOpen) return null

  const activeRun = data.agentRuns.find(r => r.id === layout.activeAgentRunId)

  return (
    <div className="w-80 shrink-0 border-l border-gray-200 bg-white">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">Agent Activity</h3>
          <Button variant="ghost" size="sm" onClick={layout.closeRightPanel}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {activeRun && (
          <div className="mt-4 space-y-3">
            <div className="rounded-lg border border-gray-200 p-3">
              <div className="flex items-center gap-2">
                <div
                  className="flex h-6 w-6 items-center justify-center rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
                  }}
                >
                  <Zap className="h-3 w-3 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-900">Agent Run</span>
              </div>

              <div className="mt-3 space-y-2">
                {activeRun.tool_calls?.map((tc) => (
                  <div key={tc.id} className="rounded border border-gray-100 bg-gray-50 p-2">
                    <p className="text-xs font-medium text-gray-700">{tc.tool_key}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Status: <span className="text-green-600">{tc.status}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function MockMainLayout() {
  const { layout } = useMockContext()

  return (
    <div className="relative flex h-full w-full overflow-hidden bg-white">
      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="absolute inset-x-0 top-0 z-10">
          <MockTicketHeader />
        </div>

        <MockChatStream />

        <div className="pointer-events-none absolute bottom-0 z-20 w-full">
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 50%)',
            }}
          />
          <div className="pointer-events-auto relative px-4 pb-6 pt-2">
            <MockComposer />
          </div>
        </div>
      </div>

      <MockActivityPanel />
      <MockInfoPanel />
    </div>
  )
}

// ============================================================================
// UTILITIES
// ============================================================================

function getTimeAgo(date: Date): string {
  const now = Date.now()
  const diffMs = now - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'just now'
  if (diffMins < 60) return `${diffMins}m`
  if (diffHours < 24) return `${diffHours}h`
  return `${diffDays}d`
}

// ============================================================================
// MOCK PROVIDER
// ============================================================================

function MockProvider({ children }: { children: React.ReactNode }) {
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false)
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false)
  const [activeAgentRunId, setActiveAgentRunId] = useState<string | null>(null)
  const [messageType, setMessageType] = useState<'agent_reply' | 'internal_note' | 'agent_external' | 'prompt'>('agent_reply')
  const [isScrolled, setIsScrolled] = useState(false)
  const [composerHeight, setComposerHeight] = useState(140)

  const value: MockContextValue = useMemo(() => ({
    data: {
      ticket: MOCK_TICKET,
      messages: MOCK_MESSAGES,
      agentRuns: [MOCK_AGENT_RUN],
      isLoading: false,
      error: null,
      hasNextPage: false,
      isFetchingNextPage: false,
      fetchNextPage: () => {},
    },
    layout: {
      isRightPanelOpen,
      isInfoPanelOpen,
      activeAgentRunId,
      isScrolled,
      composerHeight,
      highlightedToolCallId: null,
      openRightPanel: (agentRunId: string) => {
        setActiveAgentRunId(agentRunId)
        setIsRightPanelOpen(true)
        setIsInfoPanelOpen(false)
      },
      closeRightPanel: () => {
        setIsRightPanelOpen(false)
        setActiveAgentRunId(null)
      },
      toggleRightPanel: () => {
        setIsRightPanelOpen(!isRightPanelOpen)
        if (!isRightPanelOpen) setIsInfoPanelOpen(false)
      },
      toggleInfoPanel: () => {
        setIsInfoPanelOpen(!isInfoPanelOpen)
        if (!isInfoPanelOpen) setIsRightPanelOpen(false)
      },
      setIsScrolled,
      setComposerHeight,
      scrollToToolCall: () => {},
      clearHighlight: () => {},
    },
    composer: {
      messageType,
      draftContent: '',
      subject: '',
      setMessageType,
      setDraftContent: () => {},
      setSubject: () => {},
      isSubmitting: false,
      isAutoSaving: false,
      isDraftLoading: false,
      recipients: { to_emails: [], cc_emails: [], bcc_emails: [] },
      setRecipients: () => {},
      translation: {
        isEnabled: false,
        targetLanguage: null,
        ticketDetectedLanguage: 'da',
        setTargetLanguage: () => {},
      },
      attachments: {
        items: [],
        pendingUploads: [],
        isUploading: false,
        handleFileSelect: async () => {},
        removeAttachment: async () => {},
      },
    },
    presence: {
      currentTicketViewers: [
        { userId: 'user-002', name: 'Marie', email: 'marie@wilmo.io' },
      ],
      presenceByTicketId: {},
    },
    actions: {
      sendMessage: async () => {},
      approveTool: async () => {},
      rejectTool: async () => {},
      cancelAgentRun: async () => {},
      retryAgentRun: async () => {},
    },
  }), [isInfoPanelOpen, isRightPanelOpen, activeAgentRunId, messageType, isScrolled, composerHeight])

  return <MockContext.Provider value={value}>{children}</MockContext.Provider>
}

// ============================================================================
// EXPORTED COMPONENT
// ============================================================================

export interface WilmoDemoProps {
  className?: string
}

/**
 * WilmoDemo - Full interactive mockup of the Wilmo ticket/inbox interface
 *
 * Features:
 * - Message bubbles (customer, agent, internal notes)
 * - AI thinking states
 * - Composer with message type selector
 * - Activity panel showing AI actions
 * - Info panel with contact details
 *
 * Usage:
 * ```tsx
 * import { WilmoDemo } from '@/components/demo/wilmo-demo'
 *
 * <WilmoDemo className="h-[600px]" />
 * ```
 */
export function WilmoDemo({ className }: WilmoDemoProps) {
  return (
    <div className={`w-full bg-gray-50 ${className || 'h-screen'}`}>
      <div className="h-full w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
        <MockProvider>
          <MockMainLayout />
        </MockProvider>
      </div>
    </div>
  )
}

export default WilmoDemo
