package com.SE.Vibe.Coding_Base.live;

import javax.websocket.Session;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.adapter.NativeWebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** The {@code /ws} endpoint. Data flows to the client only; whatever a client sends is ignored. */
@Component
public class LiveSocketHandler extends TextWebSocketHandler {

	static final String TOMCAT_SEND_TIMEOUT = "org.apache.tomcat.websocket.BLOCKING_SEND_TIMEOUT";

	private final LivePush push;

	public LiveSocketHandler(LivePush push) {
		this.push = push;
	}

	@Override
	public void afterConnectionEstablished(WebSocketSession session) {
		limitSendTime(session);
		push.connect(session);
	}

	/**
	 * The session decorator checks its time limit only when a second thread sends, and each client has
	 * one sending thread. So Tomcat's own limit for a blocking send is set to the same time.
	 */
	private static void limitSendTime(WebSocketSession session) {
		if (session instanceof NativeWebSocketSession wrapper) {
			Session tomcatSession = wrapper.getNativeSession(Session.class);
			if (tomcatSession != null) {
				tomcatSession.getUserProperties().put(TOMCAT_SEND_TIMEOUT, (long) LivePush.SEND_TIME_LIMIT_MILLIS);
			}
		}
	}

	@Override
	public void handleTransportError(WebSocketSession session, Throwable exception) {
		push.disconnect(session.getId());
	}

	@Override
	public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
		push.disconnect(session.getId());
	}
}
