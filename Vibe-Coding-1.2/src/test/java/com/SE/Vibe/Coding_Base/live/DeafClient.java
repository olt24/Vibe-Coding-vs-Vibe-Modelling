package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.InputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;

/**
 * A client over a raw socket that completes the WebSocket handshake and then never reads, so that
 * sending to it blocks once the buffers on the way are full.
 */
final class DeafClient {

	private DeafClient() {
	}

	/** The connected socket; the caller closes it. */
	static Socket connect(int port) throws IOException {
		Socket socket = new Socket();
		socket.setReceiveBufferSize(1024);
		socket.connect(new InetSocketAddress("localhost", port), 5_000);
		socket.getOutputStream().write(("GET /ws HTTP/1.1\r\nHost: localhost:" + port + "\r\n"
				+ "Upgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Version: 13\r\n"
				+ "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
		socket.getOutputStream().flush();
		InputStream in = socket.getInputStream();
		StringBuilder response = new StringBuilder();
		while (!response.toString().endsWith("\r\n\r\n")) {
			int next = in.read();
			if (next < 0) {
				break;
			}
			response.append((char) next);
		}
		assertTrue(response.toString().startsWith("HTTP/1.1 101"), response.toString());
		// From here on nothing is read.
		return socket;
	}
}
