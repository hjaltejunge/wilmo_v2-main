"use client"

import dynamic from "next/dynamic"

const ChatDemo = dynamic(
  () => import("@/components/demo/chat-demo").then((mod) => mod.ChatDemo),
  {
    ssr: false,
    loading: () => (
      <div className="w-full rounded-sm border border-border bg-card" style={{ height: "450px" }}>
        <div className="flex h-full items-center justify-center">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      </div>
    ),
  }
)

export function LazyChatDemo() {
  return <ChatDemo height="450px" />
}
