import React from "react";
import type { ConversationDetailResponse } from "../types/conversation";
import ConversationList from "./ConversationList";

type UserResult = { id: string; username?: string; email?: string; roles?: string[] };

type Props = {
  query: string;
  setQuery: (v: string) => void;
  userResults: UserResult[];
  filteredConversations: ConversationDetailResponse[];
  activeConvId: string | null;
  onConversationClick: (id: string) => void;
  onUserClick: (user: UserResult) => Promise<void>;
  onLogout?: () => void;
};

export default function Sidebar({
  query,
  setQuery,
  userResults,
  filteredConversations,
  activeConvId,
  onConversationClick,
  onUserClick,
  onLogout,
}: Props) {
  return (
    <aside className="bg-gradient-to-b from-sky-50 to-white dark:bg-slate-800 rounded-lg p-4 shadow-md border border-slate-100 dark:border-slate-700 h-screen overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Trò chuyện</h2>
          <div className="text-xs text-slate-400 dark:text-slate-500">Tìm, chọn và trò chuyện ngay</div>
        </div>
        <div className="flex items-center space-x-3">
          {onLogout && (
            <button
              onClick={onLogout}
              title="Đăng xuất"
              className="p-2 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-150 text-slate-700 dark:text-slate-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="mb-4">
        <div className="relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm cuộc trò chuyện..."
            className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 pl-12 focus:outline-none focus:ring-1 focus:ring-slate-300 dark:focus:ring-slate-600 transition-colors duration-150"
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true" role="img">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="overflow-auto flex-1">
        <div className="space-y-3">
          {userResults.length > 0 && (
            <div className="mb-2">
              {userResults.map((u) => (
                <div key={u.id} className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer" onClick={() => onUserClick(u)}>
                  <div className="text-sm font-medium">{u.username ?? u.email}</div>
                  <div className="text-xs text-slate-500">{u.email}{u.roles ? ` • ${u.roles.join(", ")}` : ""}</div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-2">
            <ConversationList conversations={filteredConversations} activeConvId={activeConvId} onConversationClick={onConversationClick} />
          </div>
        </div>
      </div>
    </aside>
  );
}


