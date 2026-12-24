package com.SE.Vibe.Coding_Base.live;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

/** Registers the WebSocket endpoint. */
@Configuration
@EnableWebSocket
public class LiveSocketConfig implements WebSocketConfigurer {

	private final LiveSocketHandler handler;

	public LiveSocketConfig(LiveSocketHandler handler) {
		this.handler = handler;
	}

	@Override
	public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
		// No allowed origins are added: Spring then accepts only pages of FT-DT's own origin. Without
		// that, any web page open in a browser on this network could read the line's data.
		registry.addHandler(handler, "/ws");
	}
}
