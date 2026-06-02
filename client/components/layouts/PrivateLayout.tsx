'use client'
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar, PrivateHeader } from "@/components/common/layout";
import { AIChatButton, ChatProvider, HumanChatButton } from '@/features/chat'
import { ZaloContract } from "@/features/chat/components/chatZalo/ZaloContract";
import { FacebookContact } from "@/features/chat/components/chatFacebook/FacebookContact";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export function PrivateLayout({ children }: { children: React.ReactNode }) {
  const [isChatDockCollapsed, setIsChatDockCollapsed] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('private_chat_dock_collapsed')
      if (raw === '1') setIsChatDockCollapsed(true)
    } catch {
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('private_chat_dock_collapsed', isChatDockCollapsed ? '1' : '0')
    } catch {
    }
  }, [isChatDockCollapsed])

  return (
    <SidebarProvider>
      <ChatProvider>
        <div className="flex h-screen w-screen" suppressHydrationWarning>
          <AppSidebar />
          <div className="flex-1 flex flex-col w-screen" suppressHydrationWarning>
            <PrivateHeader />
            <main className="flex-1 overflow-auto bg-white">
              <div className="p-4" suppressHydrationWarning>
                {children}
              </div>
            </main>
          </div>
        </div>

        {/* Floating Chat Buttons - Always visible in private area */}
        <div className="fixed bottom-4 right-6 z-50 flex flex-col items-end gap-4">
          {!isChatDockCollapsed ? (
            <>
              <FacebookContact floating={false} />
              <ZaloContract floating={false} />
              <HumanChatButton floating={false} />
              <AIChatButton floating={false} />
            </>
          ) : null}

          <button
            type="button"
            onClick={() => setIsChatDockCollapsed((v) => !v)}
            className={[
              "group relative h-11 w-11 rounded-2xl border shadow-lg flex items-center justify-center transition-all",
              "focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:ring-offset-2 focus:ring-offset-transparent",
              isChatDockCollapsed
                ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white border-transparent shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5"
                : "bg-white/85 backdrop-blur border-gray-200 text-gray-700 hover:bg-white hover:shadow-xl hover:-translate-y-0.5",
            ].join(" ")}
            aria-label={isChatDockCollapsed ? 'Mở chat nhanh' : 'Thu gọn chat nhanh'}
            title={isChatDockCollapsed ? 'Mở' : 'Thu gọn'}
          >
            {isChatDockCollapsed ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            <span className="pointer-events-none absolute -left-2 top-1/2 hidden -translate-x-full -translate-y-1/2 rounded-xl bg-gray-900 px-2.5 py-1 text-[11px] font-semibold text-white shadow-md group-hover:block">
              {isChatDockCollapsed ? 'Mở chat' : 'Thu gọn'}
            </span>
          </button>
        </div>
      </ChatProvider>
    </SidebarProvider>
  )
}
