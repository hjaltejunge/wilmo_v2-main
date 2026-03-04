"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  Live Chat Illustration                                             */
/* ------------------------------------------------------------------ */

export function ChatIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-8 overflow-hidden">
      {/* Browser-like frame */}
      <div className="w-full max-w-sm">
        {/* Mini browser bar */}
        <div className="bg-muted/80 border border-border rounded-t-sm px-3 py-2 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-border" />
            <div className="w-2 h-2 rounded-full bg-border" />
            <div className="w-2 h-2 rounded-full bg-border" />
          </div>
          <div className="flex-1 bg-background/60 rounded-sm h-5 mx-6" />
        </div>

        {/* Page content area */}
        <div className="relative bg-background border-x border-b border-border rounded-b-sm p-4 min-h-[200px]">
          {/* Skeleton content lines */}
          <div className="space-y-3 opacity-40">
            <div className="h-3 bg-muted rounded-sm w-3/4" />
            <div className="h-3 bg-muted rounded-sm w-full" />
            <div className="h-3 bg-muted rounded-sm w-5/6" />
            <div className="h-8 bg-muted rounded-sm w-1/3 mt-4" />
            <div className="h-3 bg-muted rounded-sm w-2/3 mt-4" />
            <div className="h-3 bg-muted rounded-sm w-full" />
          </div>

          {/* Chat widget button */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 20 }}
            className="absolute bottom-3 right-3"
          >
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
          </motion.div>

          {/* Chat window overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.4, ease: "easeOut" }}
            className="absolute bottom-14 right-3 w-56"
          >
            <div className="bg-card border border-border rounded-sm shadow-xl overflow-hidden">
              {/* Chat header */}
              <div className="bg-primary px-3 py-2 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-white">Wilmo Support</p>
                  <p className="text-[8px] text-white/70">Online</p>
                </div>
              </div>

              {/* Chat messages */}
              <div className="px-3 py-3 space-y-2.5 bg-card">
                {/* Bot greeting */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 }}
                  className="flex gap-1.5"
                >
                  <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary">
                      <path d="M12 8V4H8" strokeLinecap="round" strokeLinejoin="round" />
                      <rect width="16" height="12" x="4" y="8" rx="2" />
                      <path d="M2 14h2" strokeLinecap="round" />
                      <path d="M20 14h2" strokeLinecap="round" />
                      <path d="M15 13v2" strokeLinecap="round" />
                      <path d="M9 13v2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="bg-muted/60 rounded-sm px-2 py-1.5 max-w-[85%]">
                    <p className="text-[9px] text-foreground leading-tight">Hi! How can I help you today?</p>
                  </div>
                </motion.div>

                {/* User message */}
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 }}
                  className="flex justify-end"
                >
                  <div className="bg-primary/10 rounded-sm px-2 py-1.5 max-w-[85%]">
                    <p className="text-[9px] text-foreground leading-tight">Where is my order #4821?</p>
                  </div>
                </motion.div>

                {/* Bot response */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.6 }}
                  className="flex gap-1.5"
                >
                  <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary">
                      <path d="M12 8V4H8" strokeLinecap="round" strokeLinejoin="round" />
                      <rect width="16" height="12" x="4" y="8" rx="2" />
                      <path d="M2 14h2" strokeLinecap="round" />
                      <path d="M20 14h2" strokeLinecap="round" />
                      <path d="M15 13v2" strokeLinecap="round" />
                      <path d="M9 13v2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="bg-muted/60 rounded-sm px-2 py-1.5 max-w-[85%]">
                    <p className="text-[9px] text-foreground leading-tight">
                      Your order is <span className="font-semibold text-primary">out for delivery</span> and should arrive today by 5 PM.
                    </p>
                  </div>
                </motion.div>

                {/* Typing indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 2.0 }}
                  className="flex gap-1.5"
                >
                  <div className="w-4 h-4 shrink-0" />
                  <div className="bg-muted/60 rounded-sm px-2.5 py-2 flex items-center gap-1">
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: 0 }}
                      className="w-1 h-1 rounded-full bg-muted-foreground/50"
                    />
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}
                      className="w-1 h-1 rounded-full bg-muted-foreground/50"
                    />
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}
                      className="w-1 h-1 rounded-full bg-muted-foreground/50"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Email Illustration                                                 */
/* ------------------------------------------------------------------ */

export function EmailIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-8 overflow-hidden">
      <div className="w-full max-w-sm">
        {/* Email client frame */}
        <div className="bg-card border border-border rounded-sm shadow-sm overflow-hidden">
          {/* Toolbar */}
          <div className="bg-muted/60 border-b border-border px-3 py-2 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-border" />
              <div className="w-2 h-2 rounded-full bg-border" />
              <div className="w-2 h-2 rounded-full bg-border" />
            </div>
            <div className="flex gap-2 ml-2">
              <div className="h-4 w-12 bg-muted rounded-sm" />
              <div className="h-4 w-12 bg-muted rounded-sm" />
              <div className="h-4 w-8 bg-muted rounded-sm" />
            </div>
          </div>

          <div className="flex">
            {/* Sidebar - inbox list */}
            <div className="w-[38%] border-r border-border bg-muted/20">
              {/* Email items */}
              {[
                { active: true, subject: "Return request", from: "Sarah M.", hasAi: true },
                { active: false, subject: "Order status?", from: "James K.", hasAi: false },
                { active: false, subject: "Size exchange", from: "Lisa R.", hasAi: false },
              ].map((email, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className={cn(
                    "px-2.5 py-2 border-b border-border cursor-default",
                    email.active ? "bg-primary/5 border-l-2 border-l-primary" : ""
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-semibold text-foreground truncate">{email.from}</p>
                    {email.hasAi && (
                      <span className="text-[7px] font-medium text-primary bg-primary/10 px-1 rounded shrink-0 ml-1">AI</span>
                    )}
                  </div>
                  <p className="text-[8px] text-muted-foreground truncate mt-0.5">{email.subject}</p>
                </motion.div>
              ))}
            </div>

            {/* Email content */}
            <div className="flex-1 px-3 py-3">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                {/* Email header */}
                <div className="mb-3 pb-2 border-b border-border">
                  <p className="text-[10px] font-semibold text-foreground">Re: Return request for Order #7293</p>
                  <div className="flex items-center gap-1 mt-1">
                    <p className="text-[8px] text-muted-foreground">To: sarah.m@email.com</p>
                  </div>
                </div>

                {/* AI draft badge */}
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 }}
                  className="flex items-center gap-1.5 mb-2"
                >
                  <div className="flex items-center gap-1 text-[8px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded-sm">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                    </svg>
                    AI Draft
                  </div>
                </motion.div>

                {/* Email body */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.1 }}
                  className="space-y-1.5"
                >
                  <p className="text-[9px] text-foreground leading-relaxed">Hi Sarah,</p>
                  <p className="text-[9px] text-foreground leading-relaxed">
                    Your return for Order #7293 has been approved. Here&apos;s your prepaid return label:
                  </p>
                  <div className="bg-muted/50 rounded-sm px-2 py-1.5 border border-border flex items-center gap-1.5 my-1">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary shrink-0" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                    </svg>
                    <span className="text-[8px] text-primary font-medium">return-label-7293.pdf</span>
                  </div>
                  <p className="text-[9px] text-foreground leading-relaxed">
                    Your refund of <span className="font-semibold">$89.99</span> will be processed within 3-5 business days.
                  </p>
                </motion.div>

                {/* Action buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.4 }}
                  className="flex gap-2 mt-3 pt-2 border-t border-border"
                >
                  <div className="bg-primary rounded-sm px-2.5 py-1">
                    <span className="text-[8px] font-medium text-primary-foreground">Send</span>
                  </div>
                  <div className="bg-muted rounded-sm px-2.5 py-1">
                    <span className="text-[8px] font-medium text-muted-foreground">Edit</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Phone Illustration                                                 */
/* ------------------------------------------------------------------ */

export function PhoneIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-8 overflow-hidden">
      <div className="w-full max-w-[180px]">
        {/* Phone device frame */}
        <div className="bg-card border border-dashed border-border rounded-[1.5rem] shadow-sm overflow-hidden">
          {/* Phone notch */}
          <div className="flex justify-center pt-2 pb-1 bg-card">
            <div className="w-16 h-4 bg-muted/60 rounded-full" />
          </div>

          {/* Call screen */}
          <div className="px-4 py-6 text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              {/* Caller avatar */}
              <div className="w-14 h-14 rounded-full bg-primary/5 border border-dashed border-border mx-auto flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary/40" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>

              <p className="text-[11px] font-semibold text-foreground/60 mt-3">Wilmo AI</p>
              <p className="text-[9px] text-muted-foreground/60 mt-0.5">Incoming call...</p>

              {/* Soundwave */}
              <div className="flex items-center justify-center gap-[3px] mt-5 h-8">
                {[0, 0.15, 0.3, 0.15, 0, 0.2, 0.35, 0.1, 0, 0.25, 0.15, 0].map((delay, i) => (
                  <motion.div
                    key={i}
                    animate={{ scaleY: [0.3, 1, 0.3] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8 + delay,
                      delay: delay,
                      ease: "easeInOut",
                    }}
                    className="w-[3px] h-full rounded-full bg-primary/20 origin-center"
                  />
                ))}
              </div>

              {/* Call actions */}
              <div className="flex justify-center gap-6 mt-6 mb-2">
                <div className="w-9 h-9 rounded-full bg-muted/50 border border-dashed border-border flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/40" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="1" y1="1" x2="23" y2="23" />
                    <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
                    <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2c0 .76-.13 1.48-.35 2.17" />
                  </svg>
                </div>
                <div className="w-9 h-9 rounded-full bg-primary/10 border border-dashed border-primary/30 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/50" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Phone bottom bar */}
          <div className="flex justify-center pb-2 pt-1">
            <div className="w-20 h-1 bg-muted/40 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Instagram Illustration                                             */
/* ------------------------------------------------------------------ */

export function InstagramIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-8 overflow-hidden">
      <div className="w-full max-w-sm">
        {/* Instagram DM frame */}
        <div className="bg-card border border-dashed border-border rounded-sm shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-muted/40 border-b border-dashed border-border px-3 py-2 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/40" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <div className="w-6 h-6 rounded-full bg-muted/60 border border-dashed border-border" />
            <div>
              <p className="text-[9px] font-semibold text-foreground/60">@customer_jane</p>
              <p className="text-[7px] text-muted-foreground/50">Instagram Direct</p>
            </div>
            <div className="ml-auto">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-muted-foreground/30">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Messages area */}
          <div className="px-3 py-4 space-y-3 min-h-[160px]">
            {/* Customer message */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex justify-end"
            >
              <div className="bg-muted/30 border border-dashed border-border rounded-sm px-2.5 py-1.5 max-w-[80%]">
                <p className="text-[9px] text-foreground/50 leading-tight">Hey, I saw your ad — do you ship to Denmark? 🇩🇰</p>
              </div>
            </motion.div>

            {/* AI response */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex gap-1.5"
            >
              <div className="w-4 h-4 rounded-full bg-primary/5 border border-dashed border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary/40">
                  <path d="M12 8V4H8" strokeLinecap="round" strokeLinejoin="round" />
                  <rect width="16" height="12" x="4" y="8" rx="2" />
                </svg>
              </div>
              <div className="bg-muted/30 border border-dashed border-border rounded-sm px-2.5 py-1.5 max-w-[80%]">
                <p className="text-[9px] text-foreground/50 leading-tight">Yes, we ship to Denmark! Standard delivery is 5-7 days. Want me to help you place an order?</p>
              </div>
            </motion.div>

            {/* Customer reply */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.0 }}
              className="flex justify-end"
            >
              <div className="bg-muted/30 border border-dashed border-border rounded-sm px-2.5 py-1.5 max-w-[80%]">
                <p className="text-[9px] text-foreground/50 leading-tight">That would be great! 🙌</p>
              </div>
            </motion.div>
          </div>

          {/* Input area */}
          <div className="border-t border-dashed border-border px-3 py-2 flex items-center gap-2">
            <div className="flex-1 bg-muted/20 border border-dashed border-border rounded-sm h-6 px-2 flex items-center">
              <span className="text-[8px] text-muted-foreground/30">Message...</span>
            </div>
            <div className="w-5 h-5 rounded-full bg-primary/5 flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/30" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Facebook Illustration                                              */
/* ------------------------------------------------------------------ */

export function FacebookIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-8 overflow-hidden">
      <div className="w-full max-w-sm">
        {/* Messenger frame */}
        <div className="bg-card border border-dashed border-border rounded-sm shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-muted/40 border-b border-dashed border-border px-3 py-2 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/40" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <div className="w-6 h-6 rounded-full bg-muted/60 border border-dashed border-border" />
            <div>
              <p className="text-[9px] font-semibold text-foreground/60">Emma Nielsen</p>
              <p className="text-[7px] text-muted-foreground/50">Messenger</p>
            </div>
            <div className="ml-auto flex gap-1.5">
              <div className="w-5 h-5 rounded-full bg-muted/40 border border-dashed border-border flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/30" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Messages area */}
          <div className="px-3 py-4 space-y-3 min-h-[160px]">
            {/* Customer message */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex justify-end"
            >
              <div className="bg-muted/30 border border-dashed border-border rounded-sm px-2.5 py-1.5 max-w-[80%]">
                <p className="text-[9px] text-foreground/50 leading-tight">Hi! I ordered a jacket last week but haven&apos;t received a tracking number yet?</p>
              </div>
            </motion.div>

            {/* AI response */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex gap-1.5"
            >
              <div className="w-4 h-4 rounded-full bg-primary/5 border border-dashed border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary/40">
                  <path d="M12 8V4H8" strokeLinecap="round" strokeLinejoin="round" />
                  <rect width="16" height="12" x="4" y="8" rx="2" />
                </svg>
              </div>
              <div className="bg-muted/30 border border-dashed border-border rounded-sm px-2.5 py-1.5 max-w-[80%]">
                <p className="text-[9px] text-foreground/50 leading-tight">Your order #3847 shipped yesterday! Tracking: DK-4829173. It should arrive by Thursday.</p>
              </div>
            </motion.div>

            {/* Customer reply */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.0 }}
              className="flex justify-end"
            >
              <div className="bg-muted/30 border border-dashed border-border rounded-sm px-2.5 py-1.5 max-w-[80%]">
                <p className="text-[9px] text-foreground/50 leading-tight">Perfect, thanks! 👍</p>
              </div>
            </motion.div>
          </div>

          {/* Input area */}
          <div className="border-t border-dashed border-border px-3 py-2 flex items-center gap-2">
            <div className="flex-1 bg-muted/20 border border-dashed border-border rounded-sm h-6 px-2 flex items-center">
              <span className="text-[8px] text-muted-foreground/30">Aa</span>
            </div>
            <div className="w-5 h-5 rounded-full bg-primary/5 flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/30" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Trustpilot Illustration                                            */
/* ------------------------------------------------------------------ */

export function TrustpilotIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-8 overflow-hidden">
      <div className="w-full max-w-sm">
        {/* Review panel frame */}
        <div className="bg-card border border-dashed border-border rounded-sm shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-muted/40 border-b border-dashed border-border px-3 py-2 flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-primary/30">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <p className="text-[9px] font-semibold text-foreground/60 ml-1">Reviews</p>
            <div className="ml-auto">
              <span className="text-[8px] text-muted-foreground/40">Trustpilot</span>
            </div>
          </div>

          {/* Review */}
          <div className="px-3 py-3 border-b border-dashed border-border">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className="w-5 h-5 rounded-full bg-muted/60 border border-dashed border-border" />
                <div>
                  <p className="text-[9px] font-semibold text-foreground/60">Mads K.</p>
                  <div className="flex gap-0.5">
                    {[...Array(4)].map((_, i) => (
                      <svg key={i} width="7" height="7" viewBox="0 0 24 24" fill="currentColor" className="text-primary/40">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                    <svg width="7" height="7" viewBox="0 0 24 24" fill="currentColor" className="text-muted-foreground/20">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="text-[9px] text-foreground/50 leading-relaxed">
                Delivery was a day late and the sizing was off. Had to return it. Not the best experience.
              </p>
            </motion.div>
          </div>

          {/* AI Response */}
          <div className="px-3 py-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              {/* AI draft badge */}
              <div className="flex items-center gap-1.5 mb-2">
                <div className="flex items-center gap-1 text-[8px] font-medium text-primary/60 bg-primary/5 px-1.5 py-0.5 rounded-sm border border-dashed border-primary/20">
                  <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary/40">
                    <path d="M12 8V4H8" strokeLinecap="round" strokeLinejoin="round" />
                    <rect width="16" height="12" x="4" y="8" rx="2" />
                  </svg>
                  AI Draft Reply
                </div>
              </div>

              <p className="text-[9px] text-foreground/50 leading-relaxed">
                Hi Mads, we&apos;re sorry about the delay and sizing issue. We&apos;ve processed your return and added free express shipping to your next order. We hope to make it right!
              </p>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2 }}
                className="flex gap-2 mt-3 pt-2 border-t border-dashed border-border"
              >
                <div className="bg-primary/10 border border-dashed border-primary/20 rounded-sm px-2.5 py-1">
                  <span className="text-[8px] font-medium text-primary/60">Publish</span>
                </div>
                <div className="bg-muted/30 border border-dashed border-border rounded-sm px-2.5 py-1">
                  <span className="text-[8px] font-medium text-muted-foreground/50">Edit</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
