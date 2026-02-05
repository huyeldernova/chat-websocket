package com.example.chatbe.controller;

import com.example.chatbe.dto.request.ChatMessageRequest;
import com.example.chatbe.exception.AppException;
import com.example.chatbe.service.ChatService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import java.security.Principal;
import java.util.Map;

@Controller
@RequiredArgsConstructor
@Slf4j(topic = "CHAT-HANDLER")
public class ChatMessageHandlerController {

    private final ChatService chatService;
    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/chat")
    public void handleChat(@Payload ChatMessageRequest request, Principal principal) {
        String senderId = principal != null ? principal.getName() : null;
        if (senderId == null) {
            log.warn("Anonymous sender tried to send chat");
            return;
        }
        try {
            var result = chatService.sendChatMessage(senderId, request);
            log.info("Message sent successfully to {}: {}", senderId, result.getMessage());
        } catch (AppException ex) {
            log.warn("Chat processing failed: {}", ex.getMessage());
            messagingTemplate.convertAndSendToUser(senderId, "/queue/errors", ex.getMessage());
        } catch (Exception ex) {
            log.error("Unexpected error processing chat", ex);
            messagingTemplate.convertAndSendToUser(senderId, "/queue/errors", "Internal server error");
        }
    }

}
