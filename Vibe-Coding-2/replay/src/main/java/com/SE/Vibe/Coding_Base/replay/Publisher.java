package com.SE.Vibe.Coding_Base.replay;

/** Where the replay sends its messages. */
interface Publisher {

	/**
	 * Hands one message over for publication. It waits while no further message
	 * may be unacknowledged.
	 *
	 * @throws ReplayException if this or an earlier message cannot be delivered
	 */
	void publish(String topic, byte[] payload) throws ReplayException, InterruptedException;
}
