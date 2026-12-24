package dtps.replay;

/** Connection to the broker. Failures are reported as runtime exceptions. */
public interface Publisher {

  /** Tries once to connect. */
  void connect();

  /** Hands one message over to the broker connection. */
  void publish(RecordedMessage message);

  /** Closes the connection if there is one. Never fails. */
  void disconnect();
}
