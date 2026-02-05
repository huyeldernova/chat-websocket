package com.example.chatbe.dto.request;

import com.example.chatbe.common.MessageType;
import com.example.chatbe.entity.MessageMedia;
import lombok.Getter;
import lombok.Setter;
import java.io.Serializable;
import java.util.List;

@Getter
@Setter
public class ChatMessageRequest implements Serializable {
    private String tempId;
    private String conversationId;
    private String message;
    private List<MessageMedia> messageMedia;
    private MessageType messageType;
}

