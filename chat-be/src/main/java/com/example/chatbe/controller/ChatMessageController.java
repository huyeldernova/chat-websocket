package com.example.chatbe.controller;

import com.example.chatbe.dto.response.ApiResponse;
import com.example.chatbe.dto.response.ChatMessageResponse;
import com.example.chatbe.dto.response.PageResponse;
import com.example.chatbe.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/chat")
public class ChatMessageController {

    private final ChatService chatService;

    @GetMapping("/{conversationId}")
    ApiResponse<PageResponse<ChatMessageResponse>> getMessages(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable String conversationId,
            @RequestParam(required = false, defaultValue = "1") int page,
            @RequestParam(required = false, defaultValue = "20") int size) {

        var userId = jwt.getSubject();
        var result = chatService.getMessagesByConversationId(userId, conversationId, page, size);
        return ApiResponse.<PageResponse<ChatMessageResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Messages retrieved successfully")
                .result(result)
                .build();
    }
}
