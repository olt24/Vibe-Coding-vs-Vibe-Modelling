package dtps.ingest;

/** The typed content of an accepted message. */
public sealed interface SignalValue {

  record BooleanValue(boolean value) implements SignalValue {
  }

  record IntegerValue(long value) implements SignalValue {
  }

  /** Content of a {@code machine_feedback} event. */
  record FeedbackValue(String jsonType, String status, String info) implements SignalValue {
  }

  /** An {@code isExecuting} message without a usable boolean. */
  record UnreadableExecution() implements SignalValue {
  }

  /** A signal that SRS Table 3.1 does not list. It is counted, its content is not interpreted. */
  record OtherValue() implements SignalValue {
  }
}
