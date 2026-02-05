import React from "react";
import type { ConversationDetailResponse } from "../types/conversation";
import ConversationItem from "./ConversationItem";

type Props = {
  conversations: ConversationDetailResponse[];
  activeConvId: string | null;
  onConversationClick: (id: string) => void;
};

export default function ConversationList({ conversations, activeConvId, onConversationClick }: Props) {
  if (!conversations || conversations.length === 0) {
    return <div className="p-4 text-sm text-slate-500">Không có cuộc trò chuyện</div>;
  }

  return (
    <div className="space-y-2 p-2">
      {conversations.map((c) => (
        <ConversationItem key={c.id} conversation={c} active={activeConvId === c.id} onClick={onConversationClick} />
      ))}
    </div>
  );
}


