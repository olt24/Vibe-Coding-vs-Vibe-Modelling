package com.SE.Vibe.Coding_Base.push;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;

/** The connected push clients. A client that fails or is too slow is dropped without affecting the others. */
@Component
public class PushSessions {

	private static final Logger log = LoggerFactory.getLogger(PushSessions.class);
	private static final int SEND_TIME_LIMIT_MS = 5_000;
	private static final int BUFFER_SIZE_LIMIT = 512 * 1024;

	private final Map<String, WebSocketSession> sessions = new ConcurrentHashMap<>();

	public void add(WebSocketSession session) {
		sessions.put(session.getId(),
				new ConcurrentWebSocketSessionDecorator(session, SEND_TIME_LIMIT_MS, BUFFER_SIZE_LIMIT));
	}

	public void remove(WebSocketSession session) {
		sessions.remove(session.getId());
	}

	public int size() {
		return sessions.size();
	}

	/** Sends the text to every client; a client that cannot take it is closed and removed. */
	public void broadcast(String text) {
		TextMessage message = new TextMessage(text);
		for (Map.Entry<String, WebSocketSession> e : sessions.entrySet()) {
			try {
				e.getValue().sendMessage(message);
			} catch (Exception ex) {
				log.warn("Dropping push client {}: {}", e.getKey(), ex.toString());
				sessions.remove(e.getKey());
				try {
					e.getValue().close(CloseStatus.SESSION_NOT_RELIABLE);
				} catch (Exception ignored) {
					// already gone
				}
			}
		}
	}
}
