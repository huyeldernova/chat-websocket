import api from "./apiClient";
import type {
  CreateConversationRequest,
  ConversationCreationResponse,
  ConversationDetailResponse,
  ChatMessageResponse,
} from "../types/conversation";
import type { PageResponse } from "../types/api";

export async function createConversation(req: CreateConversationRequest): Promise<ConversationCreationResponse> {
  const res = await api.post("/api/v1/conversations", req);
  return res.data?.result as ConversationCreationResponse;
}

export async function getMyConversations(
  page = 1,
  size = 20,
  conversationType?: string
): Promise<PageResponse<ConversationDetailResponse>> {
  const params: Record<string, any> = { page, size };
  if (conversationType) params.conversationType = conversationType;
  const res = await api.get("/api/v1/conversations/my-conversation", { params });
  return res.data?.result as PageResponse<ConversationDetailResponse>;
}

export async function getMessagesByConversationId(
  conversationId: string,
  page = 1,
  size?: number
): Promise<PageResponse<ChatMessageResponse>> {
  const params: Record<string, any> = { page };
  if (size !== undefined) {
    params.size = size;
  }
  const res = await api.get(`/api/v1/chat/${conversationId}`, { params });
  return res.data?.result as PageResponse<ChatMessageResponse>;
}


