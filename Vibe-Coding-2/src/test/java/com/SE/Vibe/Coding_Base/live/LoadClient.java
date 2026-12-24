package com.SE.Vibe.Coding_Base.live;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.WebSocket;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CompletionStage;
import java.util.concurrent.ConcurrentLinkedQueue;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * A WebSocket client for load tests. While messages arrive it only notes the time
 * of each; it reads them afterwards, so that reading does not delay receiving.
 */
class LoadClient implements WebSocket.Listener {

	private record Text(long nanos, String text) {
	}

	private final ConcurrentLinkedQueue<Text> texts = new ConcurrentLinkedQueue<>();
	private final StringBuilder part = new StringBuilder();
	private volatile boolean ended;
	private WebSocket socket;

	static LoadClient connect(int port) {
		LoadClient client = new LoadClient();
		client.socket = HttpClient.newHttpClient().newWebSocketBuilder()
				.buildAsync(URI.create("ws://localhost:" + port + "/ws"), client).join();
		return client;
	}

	@Override
	public CompletionStage<?> onText(WebSocket webSocket, CharSequence data, boolean last) {
		part.append(data);
		if (last) {
			texts.add(new Text(System.nanoTime(), part.toString()));
			part.setLength(0);
		}
		webSocket.request(1);
		return null;
	}

	@Override
	public CompletionStage<?> onClose(WebSocket webSocket, int statusCode, String reason) {
		ended = true;
		return null;
	}

	@Override
	public void onError(WebSocket webSocket, Throwable error) {
		ended = true;
	}

	boolean ended() {
		return ended;
	}

	int received() {
		return texts.size();
	}

	List<LineLoad.Receipt> receipts() {
		ObjectMapper json = new ObjectMapper();
		List<LineLoad.Receipt> receipts = new ArrayList<>();
		for (Text text : texts) {
			try {
				receipts.add(new LineLoad.Receipt(text.nanos(), json.readTree(text.text())));
			} catch (JsonProcessingException failure) {
				throw new AssertionError("Not JSON: " + text.text(), failure);
			}
		}
		return receipts;
	}

	void abort() {
		socket.abort();
	}
}
