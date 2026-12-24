package com.SE.Vibe.Coding_Base.push;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.io.IOException;
import java.util.Set;
import java.util.concurrent.CopyOnWriteArraySet;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/**
 * The /ws endpoint. Sends text messages {"type": ..., "data": ...} to every connected client.
 * Sends are made thread-safe by ConcurrentWebSocketSessionDecorator.
 */
@Component
public class PushHandler extends TextWebSocketHandler {

	private static final Logger LOG = LoggerFactory.getLogger(PushHandler.class);
	private static final int SEND_TIME_LIMIT_MS = 5_000;
	private static final int BUFFER_SIZE_LIMIT = 512 * 1024;

	private final ObjectMapper mapper;
	private final Set<WebSocketSession> sessions = new CopyOnWriteArraySet<>();

	public PushHandler(ObjectMapper mapper) {
		this.mapper = mapper;
	}

	@Override
	public void afterConnectionEstablished(WebSocketSession session) {
		sessions.add(new ConcurrentWebSocketSessionDecorator(session, SEND_TIME_LIMIT_MS, BUFFER_SIZE_LIMIT));
		LOG.debug("WebSocket client connected ({} connected)", sessions.size());
	}

	@Override
	public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
		sessions.removeIf(s -> s.getId().equals(session.getId()));
		LOG.debug("WebSocket client left ({} connected)", sessions.size());
	}

	@Override
	public void handleTransportError(WebSocketSession session, Throwable exception) {
		sessions.removeIf(s -> s.getId().equals(session.getId()));
	}

	public int clientCount() {
		return sessions.size();
	}

	/** Sends {"type": type, "data": data} to every client; a client that fails is dropped. */
	public void broadcast(String type, Object data) {
		if (sessions.isEmpty()) {
			return;
		}
		String json;
		try {
			ObjectNode node = mapper.createObjectNode();
			node.put("type", type);
			node.set("data", mapper.valueToTree(data));
			json = mapper.writeValueAsString(node);
		} catch (IOException | RuntimeException e) {
			LOG.warn("Cannot serialize {} message: {}", type, e.toString());
			return;
		}
		TextMessage message = new TextMessage(json);
		for (WebSocketSession s : sessions) {
			try {
				s.sendMessage(message);
			} catch (IOException | RuntimeException e) {
				LOG.warn("Dropping WebSocket client: {}", e.toString());
				sessions.remove(s);
			}
		}
	}
}
