package com.SE.Vibe.Coding_Base.replay;

/** Where the replayed messages go. */
public interface MessageSink {

	/**
	 * Sends one message, waiting as long as needed; it never discards one.
	 *
	 * @return the nanoseconds this call took if the connection had to be restored during it, otherwise 0
	 */
	long send(String topic, byte[] payload) throws Exception;

	/** Waits until every sent message has been acknowledged. */
	void awaitDelivery() throws Exception;
}
