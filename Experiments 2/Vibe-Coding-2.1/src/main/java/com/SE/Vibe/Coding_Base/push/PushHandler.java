package com.SE.Vibe.Coding_Base.push;

import java.io.UncheckedIOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import javax.annotation.PreDestroy;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * The WebSocket endpoint {@code /ws}. It only sends; messages are {@code {"type": ..., "data": ...}}.
 * Broadcasting never waits for a client.
 */
@Component
public class PushHandler extends TextWebSocketHandler {

	private static final int SEND_TIME_LIMIT_MILLIS = 10_000;
	private static final int SEND_BUFFER_LIMIT_BYTES = 512 * 1024;

	private final ObjectMapper mapper;
	private final Map<String, PushClient> clients = new ConcurrentHashMap<>();

	public PushHandler(ObjectMapper mapper) {
		this.mapper = mapper;
	}

	@Override
	public void afterConnectionEstablished(WebSocketSession session) {
		clients.put(session.getId(), new PushClient(
				new ConcurrentWebSocketSessionDecorator(session, SEND_TIME_LIMIT_MILLIS, SEND_BUFFER_LIMIT_BYTES),
				() -> clients.remove(session.getId())));
	}

	@Override
	public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
		remove(session);
	}

	@Override
	public void handleTransportError(WebSocketSession session, Throwable exception) {
		remove(session);
	}

	/** Queues a message for every connected client. The data is serialised before this returns. */
	public void broadcast(String type, Object data) {
		if (clients.isEmpty()) {
			return;
		}
		String json = serialise(new PushMessage(type, data));
		clients.values().forEach(client -> client.send(json));
	}

	@PreDestroy
	void closeAll() {
		clients.values().forEach(client -> client.close(CloseStatus.GOING_AWAY));
	}

	private void remove(WebSocketSession session) {
		PushClient client = clients.remove(session.getId());
		if (client != null) {
			client.stop();
		}
	}

	private String serialise(PushMessage message) {
		try {
			return mapper.writeValueAsString(message);
		} catch (JsonProcessingException problem) {
			throw new UncheckedIOException(problem);
		}
	}

	record PushMessage(String type, Object data) {
	}
}
