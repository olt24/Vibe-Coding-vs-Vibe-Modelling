package com.SE.Vibe.Coding_Base.ingestion;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.io.UncheckedIOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;

/**
 * Just enough of an MQTT 3.1.1 broker to test a subscriber or a publisher: it records what the client
 * sends, answers CONNECT, SUBSCRIBE, PUBLISH and PINGREQ, delivers QoS 1 messages, and can go away and
 * come back on the same port. One client at a time. The replay project's tests use it too.
 */
public final class FakeBroker implements AutoCloseable {

	public static final int CONNECT = 1;
	public static final int PUBLISH = 3;
	public static final int PUBACK = 4;
	public static final int SUBSCRIBE = 8;
	public static final int DISCONNECT = 14;

	private static final Duration PATIENCE = Duration.ofSeconds(20);

	/** The fields of a CONNECT packet. */
	public record Connect(String protocolName, int protocolLevel, boolean cleanSession, boolean willFlag,
			String clientId, String username, String password) {
	}

	/** One subscription of a SUBSCRIBE packet. */
	public record Subscribe(String topicFilter, int qos) {
	}

	/** A message the client published. */
	public record Published(String topic, byte[] payload, int qos, boolean retained) {
	}

	private final List<Published> published = new CopyOnWriteArrayList<>();
	/** Packet IDs whose PUBACK is being held back; null while acknowledgements go out at once. */
	private List<Integer> heldPubacks;
	private final BlockingQueue<Connect> connects = new LinkedBlockingQueue<>();
	private final BlockingQueue<Subscribe> subscribes = new LinkedBlockingQueue<>();
	private final BlockingQueue<Integer> acknowledged = new LinkedBlockingQueue<>();
	/** The type of every packet the clients ever sent. */
	private final List<Integer> packetTypes = new CopyOnWriteArrayList<>();

	private final int port;
	private volatile ServerSocket server;
	private volatile Socket client;
	private volatile boolean refuseSubscriptions;
	private volatile CountDownLatch connackGate = new CountDownLatch(0);
	private volatile int connackReturnCode;
	private int nextPacketId;

	/** Starts on a free port. */
	public FakeBroker() {
		this(freePort());
	}

	public FakeBroker(int port) {
		this.port = port;
		start();
	}

	/** A port that nothing listens on at the moment. */
	public static int freePort() {
		try (ServerSocket socket = new ServerSocket(0)) {
			return socket.getLocalPort();
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}

	public String url() {
		return "tcp://127.0.0.1:" + port;
	}

	public void start() {
		try {
			ServerSocket socket = new ServerSocket();
			socket.setReuseAddress(true);
			socket.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), port));
			server = socket;
			Thread thread = new Thread(() -> accept(socket), "fake-broker");
			thread.setDaemon(true);
			thread.start();
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}

	/** Drops the client and stops listening, like a broker that shuts down. */
	public void stop() {
		try {
			server.close();
			Socket current = client;
			if (current != null) {
				current.close();
			}
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}

	@Override
	public void close() {
		stop();
	}

	public void refuseSubscriptions(boolean refuse) {
		refuseSubscriptions = refuse;
	}

	/** Leaves later CONNECT packets unanswered, so that the attempt stays in progress. */
	public void holdConnack() {
		connackGate = new CountDownLatch(1);
	}

	public void releaseConnack() {
		connackGate.countDown();
	}

	/** The return code of later CONNACKs; 0 accepts, anything else rejects and closes the connection. */
	public void answerConnectWith(int returnCode) {
		connackReturnCode = returnCode;
	}

	public Connect awaitConnect() {
		return take(connects, "a CONNECT");
	}

	public Subscribe awaitSubscribe() {
		return take(subscribes, "a SUBSCRIBE");
	}

	/** Waits until the client has acknowledged the message with this ID. */
	public void awaitAcknowledgement(int packetId) {
		int id = take(acknowledged, "a PUBACK");
		if (id != packetId) {
			throw new AssertionError("expected the PUBACK for " + packetId + ", got " + id);
		}
	}

	/** Whether no connection attempt arrives within the given time. */
	public boolean noConnectWithin(Duration time) {
		try {
			return connects.poll(time.toMillis(), TimeUnit.MILLISECONDS) == null;
		}
		catch (InterruptedException ex) {
			throw new AssertionError(ex);
		}
	}

	public List<Integer> packetTypes() {
		return List.copyOf(packetTypes);
	}

	/** Everything the clients published so far, in the order received. */
	public List<Published> published() {
		return published;
	}

	/** Stops acknowledging the client's messages until {@link #releasePubacks()}. */
	public synchronized void holdPubacks() {
		heldPubacks = new ArrayList<>();
	}

	/** Acknowledges what was held back, as far as the client is still there, and goes on normally. */
	public synchronized void releasePubacks() {
		List<Integer> held = heldPubacks;
		heldPubacks = null;
		for (int packetId : held) {
			try {
				acknowledge(client, packetId);
			}
			catch (UncheckedIOException ex) {
				return;
			}
		}
	}

	private synchronized void received(Socket connection, int flags, ByteBuffer body) {
		String topic = readString(body);
		int qos = flags >> 1 & 3;
		int packetId = qos > 0 ? body.getShort() & 0xffff : 0;
		byte[] payload = new byte[body.remaining()];
		body.get(payload);
		published.add(new Published(topic, payload, qos, (flags & 1) != 0));
		if (qos == 1) {
			if (heldPubacks != null) {
				heldPubacks.add(packetId);
			}
			else {
				acknowledge(connection, packetId);
			}
		}
	}

	private static void acknowledge(Socket connection, int packetId) {
		send(connection, 0x40, new byte[] { (byte) (packetId >> 8), (byte) packetId });
	}

	/** Delivers a QoS 1 message to the client and returns its packet ID. */
	public synchronized int deliver(String topic, byte[] payload) {
		int packetId = ++nextPacketId;
		byte[] name = topic.getBytes(StandardCharsets.UTF_8);
		ByteBuffer body = ByteBuffer.allocate(4 + name.length + payload.length);
		body.putShort((short) name.length).put(name).putShort((short) packetId).put(payload);
		send(client, 0x32, body.array());
		return packetId;
	}

	/** Polls until the condition holds. */
	public static void await(String what, BooleanSupplier condition) {
		long deadline = System.nanoTime() + PATIENCE.toNanos();
		while (!condition.getAsBoolean()) {
			if (System.nanoTime() > deadline) {
				throw new AssertionError("timed out waiting for " + what);
			}
			try {
				Thread.sleep(10);
			}
			catch (InterruptedException ex) {
				throw new AssertionError(ex);
			}
		}
	}

	private static <T> T take(BlockingQueue<T> queue, String what) {
		try {
			T next = queue.poll(PATIENCE.toMillis(), TimeUnit.MILLISECONDS);
			if (next == null) {
				throw new AssertionError("timed out waiting for " + what);
			}
			return next;
		}
		catch (InterruptedException ex) {
			throw new AssertionError(ex);
		}
	}

	private void accept(ServerSocket socket) {
		while (!socket.isClosed()) {
			try (Socket connection = socket.accept()) {
				client = connection;
				serve(connection);
			}
			catch (IOException | ClientGone ex) {
				// The client or the broker closed the connection.
			}
		}
	}

	private void serve(Socket connection) throws IOException {
		DataInputStream in = new DataInputStream(new BufferedInputStream(connection.getInputStream()));
		while (true) {
			int header = in.readUnsignedByte();
			int type = header >> 4;
			int length = 0;
			int shift = 0;
			int digit;
			do {
				digit = in.readUnsignedByte();
				length |= (digit & 0x7f) << shift;
				shift += 7;
			}
			while ((digit & 0x80) != 0);
			ByteBuffer body = ByteBuffer.wrap(in.readNBytes(length));
			packetTypes.add(type);
			switch (type) {
				case CONNECT -> {
					connects.add(readConnect(body));
					awaitGate();
					int returnCode = connackReturnCode;
					send(connection, 0x20, new byte[] { 0, (byte) returnCode });
					if (returnCode != 0) {
						return;
					}
				}
				case SUBSCRIBE -> {
					short packetId = body.getShort();
					Subscribe subscribe = new Subscribe(readString(body), body.get());
					int granted = refuseSubscriptions ? 0x80 : subscribe.qos();
					send(connection, 0x90, new byte[] { (byte) (packetId >> 8), (byte) packetId, (byte) granted });
					subscribes.add(subscribe);
				}
				case PUBLISH -> received(connection, header & 0x0f, body);
				case PUBACK -> acknowledged.add((int) body.getShort());
				case 12 -> send(connection, 0xd0, new byte[0]);
				case DISCONNECT -> {
					return;
				}
				default -> {
					// Recorded in packetTypes; a test decides whether it should have been sent.
				}
			}
		}
	}

	private void awaitGate() {
		try {
			connackGate.await(PATIENCE.toMillis(), TimeUnit.MILLISECONDS);
		}
		catch (InterruptedException ex) {
			throw new AssertionError(ex);
		}
	}

	private static Connect readConnect(ByteBuffer body) {
		String protocolName = readString(body);
		int level = body.get();
		int flags = body.get() & 0xff;
		body.getShort(); // keep-alive
		String clientId = readString(body);
		boolean will = (flags & 0x04) != 0;
		if (will) {
			readString(body);
			readString(body);
		}
		String username = (flags & 0x80) != 0 ? readString(body) : null;
		String password = (flags & 0x40) != 0 ? readString(body) : null;
		return new Connect(protocolName, level, (flags & 0x02) != 0, will, clientId, username, password);
	}

	private static String readString(ByteBuffer body) {
		byte[] bytes = new byte[body.getShort() & 0xffff];
		body.get(bytes);
		return new String(bytes, StandardCharsets.UTF_8);
	}

	private static void send(Socket connection, int header, byte[] body) {
		ByteArrayOutputStream packet = new ByteArrayOutputStream();
		packet.write(header);
		int rest = body.length;
		do {
			int digit = rest & 0x7f;
			rest >>= 7;
			packet.write(rest > 0 ? digit | 0x80 : digit);
		}
		while (rest > 0);
		packet.writeBytes(body);
		try {
			OutputStream out = connection.getOutputStream();
			synchronized (connection) {
				out.write(packet.toByteArray());
				out.flush();
			}
		}
		catch (IOException ex) {
			// Like a broker, give up on a client that is gone; the read loop then ends.
			throw new ClientGone(ex);
		}
	}

	private static final class ClientGone extends UncheckedIOException {

		ClientGone(IOException cause) {
			super(cause);
		}
	}
}
