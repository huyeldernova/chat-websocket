import React from "react";
import type { Message } from "../types/conversation";

type Props = {
  messages: Message[];
  containerRef?: React.RefObject<HTMLDivElement | null>;
};

export default function MessageList({ messages, containerRef }: Props) {
  return (
    <section ref={containerRef} className="flex-1 overflow-auto mb-6 px-2 space-y-5 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent">
      {messages.map((m: Message) => (
        <div key={m.id} className={`flex ${m.me ? "justify-end" : "justify-start"}`}>
          <div className={`max-w-xs lg:max-w-md ${m.me ? "order-1" : "order-2"}`}>
            <div className={`px-3 py-1.5 rounded-2xl shadow-sm ${m.me ? "bg-sky-600 text-white" : "bg-white dark:bg-slate-700 border border-slate-200/50 dark:border-slate-600/30 text-slate-800 dark:text-slate-200"}`}>
              <div className="text-sm leading-relaxed break-words">{m.content}</div>
              <div className={`text-xs mt-1 ${m.me ? "text-sky-100" : "text-slate-400"}`}>{m.time}</div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}


