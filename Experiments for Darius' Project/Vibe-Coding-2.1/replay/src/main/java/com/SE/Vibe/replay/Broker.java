package com.SE.Vibe.replay;

/** The broker the replay publishes to. */
interface Broker {

	void connect() throws BrokerException;

	void publish(RecordedMessage message) throws BrokerException;

	/** Closes the connection; does nothing if there is none. */
	void disconnect();

	class BrokerException extends Exception {

		private static final long serialVersionUID = 1L;

		BrokerException(String message, Throwable cause) {
			super(message, cause);
		}
	}
}
