package ftdt.replay;

/** Destination of replayed messages (the MQTT broker in the program, a fake in tests). */
@jsweet.lang.Erased
public interface MessageSink {

  /** Publishes one message; throws if it could not be delivered (the runner retries). */
  void publish(ReplayMessage message) throws Exception;
}
