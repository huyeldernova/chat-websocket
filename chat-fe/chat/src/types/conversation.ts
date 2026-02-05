// Participant info type
export type ParticipantInfo = {
  userId: string;
  username?: string;
  me?: boolean;
};

// Create conversation request type
export type CreateConversationRequest = {
  participantIds: string[];
  conversationType: "PRIVATE" | "GROUP";
  conversationName?: string;
};

// Conversation creation response type
export type ConversationCreationResponse = {
  id: string;
  conversationType: "PRIVATE" | "GROUP";
  participantHash?: string | null;
  conversationAvatar?: string | null;
  conversationName?: string | null;
  participantInfo: ParticipantInfo[];
  createdAt?: string | null;
  conversationCreatedBy?: string | null;
};

// Conversation detail response type
export type ConversationDetailResponse = {
  id: string;
  conversationType: "PRIVATE" | "GROUP";
  conversationName?: string | null;
  conversationAvatar?: string | null;
  participants: ParticipantInfo[];
  lastMessageContent?: string | null;
  lastMessageTime?: string | null;
  lastActivityTime?: string | null;
};

// Chat message response type (from API)
export type ChatMessageResponse = {
  id: string;
  tempId?: string;
  conversationId: string;
  conversationAvatar?: string;
  username: string;
  me?: boolean;
  conversationType?: string;
  message: string;
  messageMedia?: any[];
  messageType?: string;
  participants?: string[];
  createdAt: string;
  conversationCreatedBy?: string;
};

// Client message type (local)
export type Message = {
  id: string;
  me?: boolean;
  content: string;
  time: string;
};


