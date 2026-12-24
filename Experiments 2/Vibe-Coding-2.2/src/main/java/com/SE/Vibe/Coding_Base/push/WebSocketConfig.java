package com.SE.Vibe.Coding_Base.push;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

	private final PushWebSocketHandler handler;

	public WebSocketConfig(PushWebSocketHandler handler) {
		this.handler = handler;
	}

	@Override
	public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
		// The dev proxy keeps the browser origin; DTPS is meant for a trusted network (SEC-1, AS-3).
		registry.addHandler(handler, "/ws").setAllowedOrigins("*");
	}
}
