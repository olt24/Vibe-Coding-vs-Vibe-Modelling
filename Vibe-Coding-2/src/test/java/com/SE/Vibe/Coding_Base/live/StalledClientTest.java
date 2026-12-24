package com.SE.Vibe.Coding_Base.live;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.io.InputStream;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.SocketException;
import java.net.SocketTimeoutException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.boot.web.embedded.tomcat.TomcatServletWebServerFactory;
import org.springframework.boot.web.server.WebServerFactoryCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.test.annotation.DirtiesContext;

/**
 * One of 5 clients stops reading its network connection while the line changes at
 * 500 messages per second. Unlike {@link StuckSendTest}, the connections are real,
 * so this also shows that the stalled one really ends.
 */
// An application of its own: the test changes twins and shrinks a server buffer.
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=stalled-client")
@Import(StalledClientTest.SmallSendBuffer.class)
@DirtiesContext
class StalledClientTest {

	/**
	 * Without this, the network stack of one machine takes so much for a client
	 * that does not read that a send blocks only after a very long time.
	 */
	@TestConfiguration
	static class SmallSendBuffer {

		@Bean
		WebServerFactoryCustomizer<TomcatServletWebServerFactory> smallSendBuffer() {
			return factory -> factory.addConnectorCustomizers(
					connector -> connector.setProperty("socket.txBufSize", "4096"));
		}
	}

	private static final int HEALTHY_CLIENTS = 4;
	/** How long the load goes on after the stalled client has been dropped. */
	private static final long AFTER_DROP_NANOS = TimeUnit.SECONDS.toNanos(3);
	private static final long GIVE_UP_NANOS = TimeUnit.SECONDS.toNanos(90);

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private LivePush push;

	private final List<LoadClient> clients = new ArrayList<>();
	private Socket stalled;

	@AfterEach
	void disconnect() throws IOException {
		clients.forEach(LoadClient::abort);
		if (stalled != null) {
			stalled.close();
		}
	}

	@Test
	void aClientThatStopsReadingDelaysNeitherTheOthersNorIngestionAndIsDropped() throws Exception {
		for (int i = 0; i < HEALTHY_CLIENTS; i++) {
			clients.add(LoadClient.connect(port));
		}
		stalled = connectAndStopReading();
		await(() -> push.clientCount() == HEALTHY_CLIENTS + 1
				&& clients.stream().allMatch(client -> client.received() >= 2));
		// All six machines keep changing, so every update is large.
		LineLoad load = new LineLoad(processor, true);
		long started = System.nanoTime();
		long[] droppedAt = { 0 };

		load.sendWhile(() -> {
			long now = System.nanoTime();
			if (droppedAt[0] == 0 && push.clientCount() <= HEALTHY_CLIENTS) {
				droppedAt[0] = now;
			}
			return droppedAt[0] == 0 ? now - started < GIVE_UP_NANOS : now - droppedAt[0] < AFTER_DROP_NANOS;
		});

		assertThat(droppedAt[0]).as("the stalled client is dropped").isNotZero();
		// The buffers take a few seconds to fill, then a send may last 5 s. The bound
		// is wide for slower machines, and below the 20 s that Tomcat allows by itself.
		assertThat(TimeUnit.NANOSECONDS.toSeconds(droppedAt[0] - started)).as("seconds until the drop")
				.isBetween(5L, 17L);
		System.out.println("Stalled client: dropped after "
				+ TimeUnit.NANOSECONDS.toMillis(droppedAt[0] - started) + " ms of load; slowest process() call "
				+ load.slowestProcessMillis() + " ms");
		assertThat(push.clientCount()).as("only the stalled client is gone").isEqualTo(HEALTHY_CLIENTS);
		assertThat(clients).noneMatch(LoadClient::ended);
		assertThat(load.slowestProcessMillis()).as("the longest a message took to be applied").isLessThan(500);
		assertThat(processor.counts().applied()).isEqualTo(load.sent());

		await(() -> clients.stream().allMatch(client -> load.hasFinalValues(client.receipts())));
		for (int i = 0; i < HEALTHY_CLIENTS; i++) {
			LineLoad.Delays delays = load.delays(clients.get(i).receipts());
			System.out.println("Stalled client: reading client " + (i + 1) + ": " + delays);

			assertThat(delays.shareWithin(1000)).as("client %d: share of changes within 1 s (%s)", i + 1, delays)
					.isGreaterThanOrEqualTo(0.95);
		}
		assertThat(endsWithin(stalled, 15_000)).as("the stalled connection has ended").isTrue();
	}

	/** Opens a WebSocket by hand on a small receive buffer, and reads nothing after the handshake. */
	private Socket connectAndStopReading() throws IOException {
		Socket socket = new Socket();
		// Before connecting, so that the connection is set up with it.
		socket.setReceiveBufferSize(4096);
		socket.connect(new InetSocketAddress(InetAddress.getLoopbackAddress(), port), 5_000);
		socket.setSoTimeout(5_000);
		String key = Base64.getEncoder().encodeToString("sixteen byte key".getBytes(StandardCharsets.US_ASCII));
		socket.getOutputStream().write(("GET /ws HTTP/1.1\r\nHost: localhost:" + port + "\r\n"
				+ "Upgrade: websocket\r\nConnection: Upgrade\r\n"
				+ "Sec-WebSocket-Key: " + key + "\r\nSec-WebSocket-Version: 13\r\n\r\n")
				.getBytes(StandardCharsets.US_ASCII));
		StringBuilder response = new StringBuilder();
		// One byte at a time, so that nothing after the handshake is taken.
		while (!response.toString().endsWith("\r\n\r\n")) {
			int next = socket.getInputStream().read();
			assertThat(next).as("the handshake is answered").isNotNegative();
			response.append((char) next);
		}
		assertThat(response.toString()).startsWith("HTTP/1.1 101");
		return socket;
	}

	/** Reads what was still on its way; true if the connection ends and not only falls silent. */
	private static boolean endsWithin(Socket socket, long millis) throws IOException {
		socket.setSoTimeout(2_000);
		long deadline = System.nanoTime() + TimeUnit.MILLISECONDS.toNanos(millis);
		InputStream in = socket.getInputStream();
		byte[] buffer = new byte[8192];
		try {
			while (System.nanoTime() < deadline) {
				if (in.read(buffer) < 0) {
					return true;
				}
			}
			return false;
		} catch (SocketTimeoutException silent) {
			return false;
		} catch (SocketException reset) {
			return true;
		}
	}

	private static void await(BooleanSupplier condition) throws InterruptedException {
		Instant deadline = Instant.now().plusSeconds(15);
		while (!condition.getAsBoolean()) {
			assertThat(Instant.now()).as("timed out").isBefore(deadline);
			Thread.sleep(50);
		}
	}
}
