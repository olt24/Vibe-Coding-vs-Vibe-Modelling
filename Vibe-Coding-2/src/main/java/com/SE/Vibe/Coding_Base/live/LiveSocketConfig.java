package com.SE.Vibe.Coding_Base.live;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
class LiveSocketConfig implements WebSocketConfigurer {

	private final LiveSocketHandler handler;

	LiveSocketConfig(LiveSocketHandler handler) {
		this.handler = handler;
	}

	@Override
	public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
		// No origins are allowed beyond the default, the backend's own. Without a
		// login, this keeps pages of other sites in a user's browser from reading.
		registry.addHandler(handler, "/ws");
	}
}
