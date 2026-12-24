package com.SE.Vibe.Coding_Base.live;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;
import org.springframework.web.socket.handler.AbstractWebSocketHandler;

/**
 * The WebSocket at {@code /ws}: plain WebSocket, from the server to the client only. Spring's default
 * applies to origins: only pages from the same origin may connect.
 */
@Configuration
@EnableWebSocket
public class LiveWebSocketConfig implements WebSocketConfigurer {

	static final String PATH = "/ws";

	private final LiveBroadcaster broadcaster;

	public LiveWebSocketConfig(LiveBroadcaster broadcaster) {
		this.broadcaster = broadcaster;
	}

	@Override
	public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
		registry.addHandler(new Handler(), PATH);
	}

	private final class Handler extends AbstractWebSocketHandler {

		@Override
		public void afterConnectionEstablished(WebSocketSession session) {
			broadcaster.connect(session);
		}

		@Override
		public void handleMessage(WebSocketSession session, WebSocketMessage<?> message) {
			// Nothing a client sends has any effect.
		}

		@Override
		public void handleTransportError(WebSocketSession session, Throwable exception) {
			broadcaster.disconnect(session.getId());
		}

		@Override
		public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
			broadcaster.disconnect(session.getId());
		}
	}
}
