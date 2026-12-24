package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.InputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;

/** A WebSocket client that stops reading: it does the handshake and then never reads again. */
final class StalledSocket {

	private StalledSocket() {
	}

	/** Connects to {@code /ws} with a tiny receive buffer, so that the server's send soon blocks. */
	static Socket open(int port) throws IOException {
		Socket socket = new Socket();
		socket.setReceiveBufferSize(1_024);
		socket.connect(new InetSocketAddress("localhost", port), 5_000);
		socket.getOutputStream().write(("GET /ws HTTP/1.1\r\nHost: localhost:" + port + "\r\n"
				+ "Upgrade: websocket\r\nConnection: Upgrade\r\n"
				+ "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n")
				.getBytes(StandardCharsets.US_ASCII));
		InputStream in = socket.getInputStream();
		StringBuilder response = new StringBuilder();
		while (!response.toString().endsWith("\r\n\r\n")) {
			int next = in.read();
			if (next < 0) {
				throw new IOException("connection closed during the handshake: " + response);
			}
			response.append((char) next);
		}
		assertTrue(response.toString().startsWith("HTTP/1.1 101"), response.toString());
		return socket;
	}
}
