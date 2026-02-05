"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import stompClient from "../src/hooks/useWebsocket";
import useDebounce from "../src/hooks/useDebounce";
import { searchUsers } from "../src/services/userService";
import { getMyConversations, createConversation, getMessagesByConversationId } from "../src/services/conversationService";
import { logout } from "../src/services/authService";
import { parseServerDate, formatTime } from "../src/utils/date";
import type { ConversationDetailResponse, Message, ChatMessageResponse } from "../src/types/conversation";
import Sidebar from "../src/components/Sidebar";
import ChatHeader from "../src/components/ChatHeader";
import MessageList from "../src/components/MessageList";
import MessageInput from "../src/components/MessageInput";

export default function Home() {
  const [query, setQuery] = useState("");
  const [userResults, setUserResults] = useState<Array<{ id: string; username?: string; email: string; roles?: string[] }>>([]);
  const debouncedQuery = useDebounce(query, 400);
  const [conversations, setConversations] = useState<ConversationDetailResponse[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const activeConversation: ConversationDetailResponse | null = activeConvId ? (conversations.find((c) => c.id === activeConvId) ?? null) : null;
  const [newMessage, setNewMessage] = useState("");
  const [messagesByConv, setMessagesByConv] = useState<Record<string, Message[]>>({});
  const router = useRouter();
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
 
  const filteredConversations = conversations.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.conversationName?.toLowerCase().includes(q) ||
      c.participants.some((p) => ((p.username ?? p.userId) as string).toLowerCase().includes(q)) ||
      c.lastMessageContent?.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchUsers(q: string) {
      if (!q.trim()) {
        setUserResults([]);
        return;
      }
      try {
        const users = await searchUsers(q);
        if (!cancelled) setUserResults(users);
      } catch (e) {
        console.error("User search failed:", e);
        if (!cancelled) setUserResults([]);
      }
    }

    fetchUsers(debouncedQuery);
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  useEffect(() => {
    async function load() {
      try {
        const res = await getMyConversations(1, 50);
        const list: ConversationDetailResponse[] = res.data;
        setConversations(list);
        setMessagesByConv({});
      } catch (e) {
        console.error("Failed to load conversations", e);
      }
    }
    load();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !stompClient) return;
    const clientAny = (stompClient as any);
    let subChat: any;

  const subscribe = () => {
      if (!clientAny?.connected) return;
      if (subChat) return;
      subChat = clientAny.subscribe("/user/queue/chat", (m: any) => {
        try {
          const msg: any = JSON.parse(m.body);
          const convId = msg.conversationId;
          const localMsg: Message = {
            id: msg.id,
            me: !!msg.me,
            content: msg.message,
            time: formatTime(parseServerDate(msg.createdAt)),
          };
          setMessagesByConv((prev) => {
            const list = prev[convId] || [];
            if (list.some((lm) => lm.id === msg.id)) return prev;
            if (msg.tempId) {
              const idx = list.findIndex((lm) => lm.id === msg.tempId);
              if (idx !== -1) {
                const newList = [...list];
                newList[idx] = localMsg;
                return { ...prev, [convId]: newList };
              }
            }
            return { ...prev, [convId]: [...list, localMsg] };
          });
        } catch (e) {}
      });

    };

    if (clientAny?.connected) subscribe();
    const originalOnConnect = clientAny?.onConnect;
    clientAny.onConnect = () => {
      if (originalOnConnect) originalOnConnect();
      subscribe();
    };

    return () => {
      try { subChat?.unsubscribe(); } catch (e) {}
      if (clientAny) clientAny.onConnect = originalOnConnect;
    };
  }, []);

  useEffect(() => {
    if (!activeConvId) return;

    async function loadMessages() {
      try {
        if ((messagesByConv[activeConvId as string] || []).length > 0) return;
        const response = await getMessagesByConversationId(activeConvId as string, 1);
        const messages: Message[] = response.data.map((msg: ChatMessageResponse) => ({
          id: msg.id,
          me: !!msg.me,
          content: msg.message,
          time: formatTime(parseServerDate(msg.createdAt))
        }));

        setMessagesByConv(prev => ({
          ...prev,
          [activeConvId as string]: messages
        }));
      } catch (e) {
        console.error("Failed to load messages", e);
      }
    }

    loadMessages();
  }, [activeConvId]);

  async function handleUserClick(user: { id: string; username?: string; email?: string }) {
    setQuery(user.username || user.email || "");
    setUserResults([]);
    try {
      const conv = await createConversation({
        participantIds: [user.id],
        conversationType: "PRIVATE",
      });
      if (conv?.id) {
        const res = await getMyConversations(1, 50);
        const list = res.data as ConversationDetailResponse[];
        setConversations(list);
        setActiveConvId(conv.id);
        const map: Record<string, Message[]> = {};
        list.forEach((c) => (map[c.id] = []));
        setMessagesByConv(map);
      }
    } catch (err) {
      console.error("createConversation failed", err);
    }
  }

  useEffect(() => {
    if (!activeConvId) return;
    const container = messagesContainerRef.current;
    if (!container) return;
    const list = messagesByConv[activeConvId] || [];
    container.scrollTop = container.scrollHeight;
  }, [activeConvId, messagesByConv]);

  function sendMessage() {
    if (!newMessage.trim()) return;

    if (typeof window === 'undefined' || !stompClient) {
      console.error("Cannot send message - server-side or not connected to websocket");
      return;
    }

    const tempId = "temp_" + Date.now();
    const messageData = {
      tempId,
      conversationId: activeConvId,
      message: newMessage,
      messageType: "TEXT"
    };

    try {
      stompClient.publish({
        destination: "/app/chat",
        body: JSON.stringify(messageData)
      });
    } catch (error) {
      console.error("Failed to send message:", error);
    }

    setConversations(prevConversations => {
      return prevConversations.map(conv => {
          if (conv.id === activeConvId) {
            const prevTempId = tempId;
            const newMsg = {
              id: prevTempId,
              me: true,
              content: newMessage,
              time: formatTime(new Date())
            };
            setMessagesByConv((prev) => {
              const prevList = prev[activeConvId || ""] || [];
              if (prevList.some((m) => m.id === prevTempId)) return prev;
              return { ...prev, [activeConvId || ""]: [...prevList, newMsg] };
            });
            return {
              ...conv,
              lastMessage: newMessage,
            };
          }
        return conv;
      });
    });

    setNewMessage("");
    setQuery((q) => q + "");
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <div className="w-full grid grid-cols-[360px_1fr] gap-6 px-0 py-0">
        <Sidebar
          query={query}
          setQuery={setQuery}
          userResults={userResults}
          filteredConversations={filteredConversations}
          activeConvId={activeConvId}
          onConversationClick={(id) => setActiveConvId(id)}
          onUserClick={handleUserClick}
          onLogout={async () => {
            try {
              await logout();
            } catch (e) {
              console.warn("Logout request failed", e);
            } finally {
              try {
                if (stompClient && (stompClient as any).activate) {
                  try { (stompClient as any).deactivate(); } catch {}
                }
              } catch {}
              if (typeof window !== "undefined") {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
              }
              router.push("/authentication");
            }
          }}
        />

        <main className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-md border border-slate-100 dark:border-slate-700 h-screen flex flex-col">
          {!activeConversation ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="w-full text-center py-12">
                <div className="mb-3" />
                <h3 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-3">Chào mừng đến với Chat</h3>
                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-4">Chọn cuộc trò chuyện bên trái hoặc tìm người để bắt đầu.</p>
              </div>
            </div>
          ) : (
            <>
              <ChatHeader activeConversation={activeConversation} />
              <MessageList messages={(messagesByConv[activeConvId || ""] || [])} containerRef={messagesContainerRef} />
            </>
          )}

          {activeConversation && (
            <MessageInput newMessage={newMessage} setNewMessage={setNewMessage} sendMessage={sendMessage} disabled={!activeConversation} />
          )}
        </main>
      </div>
    </div>
  );
}
