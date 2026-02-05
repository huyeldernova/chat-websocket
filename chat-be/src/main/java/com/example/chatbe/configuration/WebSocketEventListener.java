package com.example.chatbe.configuration;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import java.util.UUID;

@Component
@RequiredArgsConstructor
@Slf4j
public class WebSocketEventListener {

    @EventListener
    public void onConnected(SessionConnectEvent connectEvent) {
        String socketSession = UUID.randomUUID().toString();
        log.info("WebSocket connected");
    }

    @EventListener
    public void onDisconnected(SessionDisconnectEvent disconnectEvent) {
        log.info("WebSocket disconnected");
    }

}
