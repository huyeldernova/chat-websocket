import type { ConversationDetailResponse } from "../types/conversation";

type Props = {
  conversation: ConversationDetailResponse;
  active: boolean;
  onClick: (id: string) => void;
};

function initials(name?: string, fallback?: string) {
  const base = name || fallback || "";
  const parts = base.trim().split(/\s+/);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function ConversationItem({ conversation, active, onClick }: Props) {
  const title = conversation.conversationName || conversation.participants.map(p => p.username ?? p.userId).filter(Boolean).join(", ");
  const others = conversation.participants.filter(p => !p.me).map(p => p.username ?? p.userId).join(", ");
  const subtitle = conversation.lastMessageContent ? conversation.lastMessageContent : (conversation.conversationName ? "" : others);
  const time = conversation.lastMessageTime ?? "bây giờ";
  const first = conversation.participants && conversation.participants.length > 0 ? conversation.participants[0] : undefined;
  const avatarSeed = (conversation.conversationName ?? (first?.username ?? first?.userId)) ?? undefined;

  return (
    <div
      onClick={() => onClick(conversation.id)}
      className={`flex items-center gap-3 p-3 rounded-lg transition-colors duration-150 cursor-pointer ${active ? "bg-white dark:bg-slate-700 shadow-sm" : "hover:bg-slate-50 dark:hover:bg-slate-700"}`}
      role="button"
      aria-pressed={active}
    >
      <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-br from-sky-100 to-white border border-slate-100 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-sky-600 font-semibold">
        {initials(avatarSeed, undefined)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold truncate text-slate-800 dark:text-slate-100">{title}</div>
          <div className="text-xs text-slate-400 ml-3 flex-shrink-0">{time}</div>
        </div>
        <div className="text-xs text-slate-500 truncate mt-1">{subtitle}</div>
      </div>
    </div>
  );
}


