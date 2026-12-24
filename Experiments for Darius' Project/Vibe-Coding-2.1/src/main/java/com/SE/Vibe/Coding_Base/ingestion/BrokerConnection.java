package com.SE.Vibe.Coding_Base.ingestion;

/** A subscription to the broker. */
interface BrokerConnection {

	/** Connects and subscribes; throws if either fails. */
	void open() throws Exception;

	/** Blocks until the open connection is lost. */
	void awaitLoss() throws InterruptedException;

	/** Releases the connection; does nothing if there is none. */
	void close();
}
