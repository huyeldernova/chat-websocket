import React from "react";
import type { ConversationDetailResponse } from "../types/conversation";

type Props = {
  activeConversation: ConversationDetailResponse | null;
};

export default function ChatHeader({ activeConversation }: Props) {
  if (!activeConversation) return null;

  return (
    <header className="border-b border-slate-200/50 dark:border-slate-600/50 pb-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-sky-100 to-white border border-slate-100 dark:from-slate-700 dark:to-slate-800">
            <svg className="w-7 h-7 text-sky-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" role="img">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">{activeConversation.conversationName}</h3>
          </div>
        </div>
      </div>
    </header>
  );
}


