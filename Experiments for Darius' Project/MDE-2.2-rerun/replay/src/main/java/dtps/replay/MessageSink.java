package dtps.replay;

/** Destination of replayed messages. */
public interface MessageSink {

  /** Publishes one message; throws a {@link RuntimeException} if it was not handed over. */
  void publish(Message message);

  /** Blocks until publishing can be tried again. */
  void recover() throws InterruptedException;
}
