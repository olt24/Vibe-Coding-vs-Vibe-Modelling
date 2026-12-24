package com.SE.Vibe.Coding_Base.live;

import org.springframework.boot.web.embedded.tomcat.TomcatServletWebServerFactory;
import org.springframework.boot.web.server.WebServerFactoryCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Limits the operating system's send buffer of each connection.
 *
 * <p>A send blocks, and so shows that a client is slow, only once that buffer is full. Linux lets it
 * grow to megabytes: minutes of outdated updates would wait in it, and a client that stopped reading
 * would go unnoticed for as long. With this limit it holds a few seconds of updates, whatever the
 * system. The limit applies to HTTP responses too, which is no restriction in a local network.
 */
@Configuration(proxyBeanMethods = false)
public class LiveSocketBufferConfig {

	static final int SEND_BUFFER_BYTES = 64 * 1024;

	@Bean
	WebServerFactoryCustomizer<TomcatServletWebServerFactory> limitedSendBuffer() {
		return factory -> factory.addConnectorCustomizers(
				connector -> connector.setProperty("socket.txBufSize", Integer.toString(SEND_BUFFER_BYTES)));
	}
}
