package com.SE.Vibe.Coding_Base.replay;

/** The replayer's way to the broker: one connection at a time. */
interface Link extends AutoCloseable {

	/** Opens a new connection; waits and retries until the broker accepts one. */
	void connect() throws InterruptedException;

	/** False once the connection is lost or a message could not be sent. */
	boolean isConnected();

	/**
	 * Hands a message over without waiting for the broker. {@code acknowledged} runs, on any thread,
	 * once the broker has it. A failure makes the link disconnected; it is not thrown.
	 */
	void publish(String topic, byte[] payload, Runnable acknowledged);

	/** Ends the current connection. After this, {@link #connect()} may be called again. */
	@Override
	void close();
}
