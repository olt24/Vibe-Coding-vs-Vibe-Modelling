/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

/** Where the player sends messages: the broker, or a fake in tests. */
@jsweet.lang.Erased
public interface MessageSink {

  /**
   * Delivers one message with QoS 1 and the retain flag of the message and returns once the
   * broker has acknowledged it.
   */
  void publish(RecordedMessage message) throws PublishFailedException;

  /** Blocks until the sink is connected to the broker again; returns at once if it is. */
  void awaitConnected() throws InterruptedException;

  /** Releases the connection; the default does nothing. */
  default void close() {
  }
}
