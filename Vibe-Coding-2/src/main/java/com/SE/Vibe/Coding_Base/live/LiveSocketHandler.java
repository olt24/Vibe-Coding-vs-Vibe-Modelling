package com.SE.Vibe.Coding_Base.live;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/**
 * The connections of {@code /ws}. Only the server sends: what a client sends is
 * ignored, as the inherited handling of text does nothing.
 */
@Component
class LiveSocketHandler extends TextWebSocketHandler {

	private final LivePush push;

	LiveSocketHandler(LivePush push) {
		this.push = push;
	}

	@Override
	public void afterConnectionEstablished(WebSocketSession session) {
		push.connect(session);
	}

	@Override
	public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
		push.disconnect(session.getId());
	}

	@Override
	public void handleTransportError(WebSocketSession session, Throwable failure) {
		push.disconnect(session.getId());
	}
}
