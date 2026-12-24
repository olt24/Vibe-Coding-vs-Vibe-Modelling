package ftdt.replay;

/** Where replayed messages go. */
public interface MessageSink {

  /**
   * Publishes one message, waiting as long as the destination is unavailable.
   *
   * @return true if the replay was interrupted by an unavailable destination, so that the spacing
   *     has to resume from now
   */
  boolean publish(RecordedMessage message) throws InterruptedException;
}
