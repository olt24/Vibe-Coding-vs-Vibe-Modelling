package com.SE.Vibe.Coding_Base.ingestion;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Test double that speaks just enough MQTT 3.1.1 to serve one subscriber, and
 * records what the client sends. It can be stopped and started again on the same
 * port. It is not a broker: real broker behaviour is checked by hand.
 */
public final class FakeBroker implements AutoCloseable {

	private static final int CONNECT = 1;
	private static final int PUBLISH = 3;
	private static final int PUBACK = 4;
	private static final int SUBSCRIBE = 8;
	private static final int PINGREQ = 12;
	private static final int DISCONNECT = 14;

	/** The fields of a CONNECT packet; user name and password are null if absent. */
	public record Connect(String protocol, int level, int flags, String clientId, String username, String password) {

		boolean cleanSession() {
			return (flags & 0x02) != 0;
		}

		boolean hasWill() {
			// Will flag, will QoS and will retain.
			return (flags & 0x3C) != 0;
		}
	}

	public record Subscription(String filter, int qos) {
	}

	public final List<Connect> connects = new CopyOnWriteArrayList<>();
	public final List<Subscription> subscriptions = new CopyOnWriteArrayList<>();
	/** Packet identifiers the client acknowledged. */
	public final List<Integer> acknowledged = new CopyOnWriteArrayList<>();
	/** The type of every packet the client sent. */
	public final List<Integer> packetTypes = new CopyOnWriteArrayList<>();

	/** CONNACK return code; 0 accepts, 5 means not authorized. */
	public volatile int connectReturnCode;
	public volatile boolean rejectSubscriptions;
	/** Accepts connections and reads what arrives, but never answers a CONNECT, like a hung broker. */
	public volatile boolean silent;

	private final int port;
	private ServerSocket server;
	private volatile Socket client;
	private int nextPacketId = 1;

	public FakeBroker() throws IOException {
		this(freePort());
		start();
	}

	/** A broker on a known port that is not yet listening. */
	public FakeBroker(int port) {
		this.port = port;
	}

	public static int freePort() throws IOException {
		try (ServerSocket socket = new ServerSocket(0)) {
			return socket.getLocalPort();
		}
	}

	public String url() {
		return "tcp://127.0.0.1:" + port;
	}

	public synchronized void start() throws IOException {
		ServerSocket listening = new ServerSocket();
		listening.setReuseAddress(true);
		listening.bind(new InetSocketAddress("127.0.0.1", port));
		server = listening;
		thread("fake-broker-accept", () -> {
			while (!listening.isClosed()) {
				try {
					Socket accepted = listening.accept();
					thread("fake-broker-client", () -> serve(accepted));
				} catch (IOException closed) {
					return;
				}
			}
		});
	}

	/** Stops listening and drops the connection, like a broker that goes down. */
	public synchronized void stop() throws IOException {
		if (server != null) {
			server.close();
		}
		if (client != null) {
			client.close();
		}
	}

	@Override
	public void close() throws IOException {
		stop();
	}

	/** Delivers a message to the client with QoS 1. */
	public synchronized int publish(String topic, byte[] payload) throws IOException {
		int packetId = nextPacketId++;
		ByteArrayOutputStream body = new ByteArrayOutputStream();
		byte[] name = topic.getBytes(StandardCharsets.UTF_8);
		writeShort(body, name.length);
		body.write(name);
		writeShort(body, packetId);
		body.write(payload);
		send(client, 0x32, body.toByteArray());
		return packetId;
	}

	private void serve(Socket socket) {
		try (socket; DataInputStream in = new DataInputStream(socket.getInputStream())) {
			while (true) {
				int header = in.readUnsignedByte();
				byte[] body = new byte[readRemainingLength(in)];
				in.readFully(body);
				int type = header >> 4;
				packetTypes.add(type);
				DataInputStream packet = new DataInputStream(new ByteArrayInputStream(body));
				switch (type) {
					case CONNECT -> {
						connects.add(readConnect(packet));
						if (!silent) {
							client = socket;
							send(socket, 0x20, new byte[] { 0, (byte) connectReturnCode });
						}
					}
					case SUBSCRIBE -> {
						int packetId = packet.readUnsignedShort();
						String filter = readString(packet);
						int qos = packet.readUnsignedByte();
						subscriptions.add(new Subscription(filter, qos));
						send(socket, 0x90, new byte[] { (byte) (packetId >> 8), (byte) packetId,
								(byte) (rejectSubscriptions ? 0x80 : qos) });
					}
					case PUBACK -> acknowledged.add(packet.readUnsignedShort());
					case PINGREQ -> send(socket, 0xD0, new byte[0]);
					case DISCONNECT -> {
						return;
					}
					default -> {
						// Recorded in packetTypes; PUBLISH from the client must never appear.
					}
				}
			}
		} catch (IOException closed) {
			// The client or the test closed the connection.
		}
	}

	/** @return true if the client ever sent a PUBLISH packet */
	public boolean receivedPublish() {
		return packetTypes.contains(PUBLISH);
	}

	private static Connect readConnect(DataInputStream packet) throws IOException {
		String protocol = readString(packet);
		int level = packet.readUnsignedByte();
		int flags = packet.readUnsignedByte();
		packet.readUnsignedShort(); // keep-alive
		String clientId = readString(packet);
		if ((flags & 0x04) != 0) {
			readString(packet); // will topic
			readString(packet); // will message
		}
		String username = (flags & 0x80) != 0 ? readString(packet) : null;
		String password = (flags & 0x40) != 0 ? readString(packet) : null;
		return new Connect(protocol, level, flags, clientId, username, password);
	}

	private static String readString(DataInputStream in) throws IOException {
		byte[] bytes = new byte[in.readUnsignedShort()];
		in.readFully(bytes);
		return new String(bytes, StandardCharsets.UTF_8);
	}

	private static int readRemainingLength(DataInputStream in) throws IOException {
		int length = 0;
		int shift = 0;
		int digit;
		do {
			digit = in.readUnsignedByte();
			length |= (digit & 0x7F) << shift;
			shift += 7;
		} while ((digit & 0x80) != 0);
		return length;
	}

	private static synchronized void send(Socket socket, int header, byte[] body) throws IOException {
		ByteArrayOutputStream packet = new ByteArrayOutputStream();
		packet.write(header);
		int length = body.length;
		do {
			int digit = length & 0x7F;
			length >>= 7;
			packet.write(length > 0 ? digit | 0x80 : digit);
		} while (length > 0);
		packet.write(body);
		OutputStream out = socket.getOutputStream();
		out.write(packet.toByteArray());
		out.flush();
	}

	private static void writeShort(ByteArrayOutputStream out, int value) {
		out.write(value >> 8);
		out.write(value);
	}

	private static void thread(String name, Runnable task) {
		Thread thread = new Thread(task, name);
		thread.setDaemon(true);
		thread.start();
	}
}
