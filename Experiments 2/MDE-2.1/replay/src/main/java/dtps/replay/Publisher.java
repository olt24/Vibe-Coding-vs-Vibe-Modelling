package dtps.replay;

/** The broker connection as the {@link Replayer} uses it. */
interface Publisher {

  /** Makes one attempt to connect. */
  void connect() throws PublisherException;

  /** Publishes one message and returns once it has been handed over. */
  void publish(RecordedMessage message) throws PublisherException;

  /** Closes the connection cleanly. */
  void disconnect();
}
