package com.SE.Vibe.Coding_Base.ingestion;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.EOFException;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.UncheckedIOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.function.BooleanSupplier;

/**
 * A stand-in MQTT 3.1.1 broker for tests, without Docker or a library. It does just enough to serve
 * one subscribing client, and records everything the client sends so tests can check it. It does not
 * route messages: a test hands it messages to deliver.
 */
public final class FakeMqttBroker implements AutoCloseable {

	private static final int CONNECT = 1;
	private static final int PUBLISH = 3;
	private static final int PUBACK = 4;
	private static final int SUBSCRIBE = 8;
	private static final int PINGREQ = 12;
	private static final int DISCONNECT = 14;

	/** What a client asked for when it connected. */
	public record Connect(String protocolName, int protocolLevel, boolean cleanSession, boolean willFlag,
			String clientId, String username, String password) {
	}

	public record Subscription(String topicFilter, int qos) {
	}

	public final List<Connect> connects = new CopyOnWriteArrayList<>();
	public final List<Subscription> subscriptions = new CopyOnWriteArrayList<>();
	public final List<Integer> acknowledged = new CopyOnWriteArrayList<>();
	/** Types of packets a subscribe-only client has no business sending, PUBLISH among them. */
	public final List<Integer> publicationsAndOtherPackets = new CopyOnWriteArrayList<>();
	public final List<String> disconnects = new CopyOnWriteArrayList<>();

	/** Run when a subscription request has arrived, before it is answered. */
	public volatile Runnable onSubscribe = () -> {
	};

	/** This many of the next connection attempts are refused as "not authorised". */
	public volatile int connectsToRefuse;

	/** If set, the next connection is cut as soon as it has been accepted. */
	public volatile boolean dropRightAfterNextAccept;

	/** If set, every subscription is answered with the failure code 0x80. */
	public volatile boolean refuseSubscriptions;

	private final List<Client> clients = new CopyOnWriteArrayList<>();
	private final int port;
	private volatile ServerSocket server;
	private int nextMessageId = 1;

	/** A broker listening on a free port. */
	public FakeMqttBroker() {
		this.port = freePort();
		start();
	}

	/** A broker for this port that does not listen until {@link #start()}. */
	public FakeMqttBroker(int port) {
		this.port = port;
	}

	/** A port on which nothing is listening. */
	public static int freePort() {
		try (ServerSocket socket = new ServerSocket(0)) {
			return socket.getLocalPort();
		}
		catch (IOException e) {
			throw new UncheckedIOException(e);
		}
	}

	public String url() {
		return "tcp://127.0.0.1:" + port;
	}

	public synchronized void start() {
		try {
			ServerSocket socket = new ServerSocket();
			socket.setReuseAddress(true);
			socket.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), port));
			server = socket;
			daemon(() -> accept(socket));
		}
		catch (IOException e) {
			throw new UncheckedIOException(e);
		}
	}

	/** Stops listening and cuts all connections, like a broker that goes away. */
	public synchronized void stop() {
		try {
			if (server != null) {
				server.close();
				server = null;
			}
		}
		catch (IOException e) {
			throw new UncheckedIOException(e);
		}
		dropConnections();
	}

	public void dropConnections() {
		clients.forEach(Client::close);
	}

	@Override
	public void close() {
		stop();
	}

	/** Delivers a message with QoS 1 to every subscribed client and returns its message ID. */
	public synchronized int deliver(String topic, byte[] payload) {
		int messageId = nextMessageId++;
		ByteArrayOutputStream body = new ByteArrayOutputStream();
		writeString(body, topic);
		body.write(messageId >> 8);
		body.write(messageId);
		body.writeBytes(payload);
		clients.stream().filter(client -> client.subscribed)
				.forEach(client -> client.send(PUBLISH << 4 | 0x02, body.toByteArray()));
		return messageId;
	}

	public int deliver(String topic, String payload) {
		return deliver(topic, payload.getBytes(StandardCharsets.UTF_8));
	}

	/** Waits until the condition holds, and fails after the timeout. */
	public static void await(String what, Duration timeout, BooleanSupplier condition) {
		long deadline = System.nanoTime() + timeout.toNanos();
		while (!condition.getAsBoolean()) {
			if (System.nanoTime() > deadline) {
				throw new AssertionError("Timed out waiting until " + what);
			}
			try {
				Thread.sleep(20);
			}
			catch (InterruptedException e) {
				throw new IllegalStateException(e);
			}
		}
	}

	private void accept(ServerSocket socket) {
		while (!socket.isClosed()) {
			try {
				Client client = new Client(socket.accept());
				clients.add(client);
				daemon(client::serve);
			}
			catch (IOException e) {
				return;
			}
		}
	}

	private static void daemon(Runnable task) {
		Thread thread = new Thread(task, "fake-mqtt-broker");
		thread.setDaemon(true);
		thread.start();
	}

	private static void writeString(ByteArrayOutputStream out, String text) {
		byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
		out.write(bytes.length >> 8);
		out.write(bytes.length);
		out.writeBytes(bytes);
	}

	private static String readString(DataInputStream in) throws IOException {
		return new String(in.readNBytes(in.readUnsignedShort()), StandardCharsets.UTF_8);
	}

	private final class Client {

		private final Socket socket;
		private volatile boolean subscribed;

		Client(Socket socket) {
			this.socket = socket;
		}

		void serve() {
			try (socket) {
				InputStream in = socket.getInputStream();
				while (true) {
					int header = in.read();
					if (header < 0) {
						return;
					}
					int length = 0;
					int shift = 0;
					int digit;
					do {
						digit = in.read();
						if (digit < 0) {
							return;
						}
						length |= (digit & 0x7f) << shift;
						shift += 7;
					}
					while ((digit & 0x80) != 0);
					byte[] body = in.readNBytes(length);
					if (body.length < length) {
						throw new EOFException();
					}
					handle(header >> 4, new DataInputStream(new ByteArrayInputStream(body)));
				}
			}
			catch (IOException e) {
				// The connection ended.
			}
			finally {
				clients.remove(this);
			}
		}

		private void handle(int type, DataInputStream body) throws IOException {
			switch (type) {
				case CONNECT -> {
					String protocolName = readString(body);
					int level = body.readUnsignedByte();
					int flags = body.readUnsignedByte();
					body.readUnsignedShort(); // keep-alive
					String clientId = readString(body);
					boolean will = (flags & 0x04) != 0;
					if (will) {
						readString(body);
						readString(body);
					}
					String username = (flags & 0x80) != 0 ? readString(body) : null;
					String password = (flags & 0x40) != 0 ? readString(body) : null;
					connects.add(new Connect(protocolName, level, (flags & 0x02) != 0, will, clientId, username,
							password));
					if (connectsToRefuse > 0) {
						connectsToRefuse--;
						send(0x20, new byte[] { 0, 5 });
						close();
						return;
					}
					send(0x20, new byte[] { 0, 0 });
					if (dropRightAfterNextAccept) {
						dropRightAfterNextAccept = false;
						close();
					}
				}
				case SUBSCRIBE -> {
					int messageId = body.readUnsignedShort();
					List<Subscription> requested = new ArrayList<>();
					while (body.available() > 0) {
						requested.add(new Subscription(readString(body), body.readUnsignedByte()));
					}
					onSubscribe.run();
					ByteArrayOutputStream answer = new ByteArrayOutputStream();
					answer.write(messageId >> 8);
					answer.write(messageId);
					requested.forEach(s -> answer.write(refuseSubscriptions ? 0x80 : s.qos()));
					subscribed = !refuseSubscriptions;
					subscriptions.addAll(requested);
					send(0x90, answer.toByteArray());
				}
				case PUBACK -> acknowledged.add(body.readUnsignedShort());
				case PINGREQ -> send(0xD0, new byte[0]);
				case DISCONNECT -> disconnects.add("disconnect");
				default -> publicationsAndOtherPackets.add(type);
			}
		}

		synchronized void send(int header, byte[] body) {
			try {
				ByteArrayOutputStream packet = new ByteArrayOutputStream();
				packet.write(header);
				int length = body.length;
				do {
					int digit = length & 0x7f;
					length >>= 7;
					packet.write(length > 0 ? digit | 0x80 : digit);
				}
				while (length > 0);
				packet.writeBytes(body);
				OutputStream out = socket.getOutputStream();
				out.write(packet.toByteArray());
				out.flush();
			}
			catch (IOException e) {
				close();
			}
		}

		void close() {
			try {
				socket.close();
			}
			catch (IOException e) {
				// Already closed.
			}
		}
	}
}
