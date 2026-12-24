package com.SE.Vibe.Coding_Base.replay;

import java.io.ByteArrayInputStream;
import java.io.DataInputStream;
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
import java.util.function.BooleanSupplier;

/**
 * A small MQTT 3.1.1 broker for one publisher: it records what arrives, acknowledges it, can hold
 * acknowledgements back, and can cut the connection. It does not deliver messages to anyone.
 */
final class RecordingBroker implements AutoCloseable {

	record Publication(String topic, byte[] payload, int qos, boolean retain, boolean duplicate, int messageId) {
	}

	private final int port;
	private final List<Publication> publications = new ArrayList<>();
	private final List<Integer> unacknowledged = new ArrayList<>();
	private ServerSocket server;
	private Socket connection;
	private boolean holdAcknowledgements;
	private int cutAfterPublications = -1;
	private int connects;
	private int disconnects;
	private boolean cleanSessionRequested;

	/** Listens on a free port. */
	RecordingBroker() {
		this(freePort());
		start();
	}

	/** Does not listen until {@link #start()}. */
	RecordingBroker(int port) {
		this.port = port;
	}

	static int freePort() {
		try (ServerSocket socket = new ServerSocket(0)) {
			return socket.getLocalPort();
		}
		catch (IOException e) {
			throw new UncheckedIOException(e);
		}
	}

	String url() {
		return "tcp://127.0.0.1:" + port;
	}

	synchronized void start() {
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

	synchronized List<Publication> publications() {
		return new ArrayList<>(publications);
	}

	synchronized int publicationCount() {
		return publications.size();
	}

	synchronized int unacknowledgedCount() {
		return unacknowledged.size();
	}

	synchronized int connects() {
		return connects;
	}

	synchronized int disconnects() {
		return disconnects;
	}

	synchronized boolean cleanSessionRequested() {
		return cleanSessionRequested;
	}

	synchronized void holdAcknowledgements() {
		holdAcknowledgements = true;
	}

	/** Acknowledges the oldest held messages. */
	synchronized void acknowledge(int count) {
		for (int i = 0; i < count && !unacknowledged.isEmpty(); i++) {
			sendAcknowledgement(unacknowledged.remove(0));
		}
	}

	synchronized void acknowledgeEverythingFromNowOn() {
		holdAcknowledgements = false;
		acknowledge(unacknowledged.size());
	}

	/** Cuts the connection when this many publications have arrived, leaving the last one unacknowledged. */
	synchronized void cutAfter(int publicationCount) {
		cutAfterPublications = publicationCount;
	}

	/** Stops listening and cuts the connection. */
	@Override
	public synchronized void close() {
		try {
			if (server != null) {
				server.close();
				server = null;
			}
			if (connection != null) {
				connection.close();
			}
		}
		catch (IOException e) {
			throw new UncheckedIOException(e);
		}
	}

	static void await(String what, Duration timeout, BooleanSupplier condition) throws InterruptedException {
		long deadline = System.nanoTime() + timeout.toNanos();
		while (!condition.getAsBoolean()) {
			if (System.nanoTime() > deadline) {
				throw new AssertionError("Timed out waiting until " + what);
			}
			Thread.sleep(10);
		}
	}

	private static void daemon(Runnable task) {
		Thread thread = new Thread(task, "recording-broker");
		thread.setDaemon(true);
		thread.start();
	}

	private void accept(ServerSocket socket) {
		while (!socket.isClosed()) {
			try {
				Socket accepted = socket.accept();
				daemon(() -> serve(accepted));
			}
			catch (IOException e) {
				return;
			}
		}
	}

	private void serve(Socket socket) {
		synchronized (this) {
			connection = socket;
			// Acknowledgements belong to the connection they arrived on.
			unacknowledged.clear();
		}
		try (socket) {
			InputStream in = socket.getInputStream();
			DataInputStream stream = new DataInputStream(new java.io.BufferedInputStream(in, 1 << 16));
			while (true) {
				int header = stream.read();
				if (header < 0) {
					return;
				}
				int length = 0;
				int shift = 0;
				int digit;
				do {
					digit = stream.readUnsignedByte();
					length |= (digit & 0x7f) << shift;
					shift += 7;
				}
				while ((digit & 0x80) != 0);
				byte[] body = stream.readNBytes(length);
				if (body.length < length || !handle(socket, header, body)) {
					return;
				}
			}
		}
		catch (IOException e) {
			// The connection ended.
		}
	}

	private synchronized boolean handle(Socket socket, int header, byte[] body) throws IOException {
		if (socket != connection) {
			return false;
		}
		DataInputStream in = new DataInputStream(new ByteArrayInputStream(body));
		switch (header >> 4) {
			case 1 -> { // CONNECT
				in.readNBytes(in.readUnsignedShort()); // protocol name
				in.readUnsignedByte(); // protocol level
				cleanSessionRequested = (in.readUnsignedByte() & 0x02) != 0;
				connects++;
				write(new byte[] { 0x20, 2, (byte) 0, 0 });
			}
			case 3 -> { // PUBLISH
				String topic = new String(in.readNBytes(in.readUnsignedShort()), StandardCharsets.UTF_8);
				int qos = header >> 1 & 0x03;
				int messageId = qos > 0 ? in.readUnsignedShort() : 0;
				publications.add(new Publication(topic, in.readAllBytes(), qos, (header & 0x01) != 0,
						(header & 0x08) != 0, messageId));
				if (publications.size() == cutAfterPublications) {
					socket.close();
					return false;
				}
				if (holdAcknowledgements) {
					unacknowledged.add(messageId);
				}
				else if (qos > 0) {
					sendAcknowledgement(messageId);
				}
			}
			case 12 -> write(new byte[] { (byte) 0xD0, 0 }); // PINGREQ
			case 14 -> disconnects++; // DISCONNECT
			default -> {
				return false;
			}
		}
		return true;
	}

	private void sendAcknowledgement(int messageId) {
		write(new byte[] { 0x40, 2, (byte) (messageId >> 8), (byte) messageId });
	}

	private synchronized void write(byte[] packet) {
		try {
			OutputStream out = connection.getOutputStream();
			out.write(packet);
			out.flush();
		}
		catch (IOException e) {
			// The reading side notices the broken connection.
		}
	}
}
