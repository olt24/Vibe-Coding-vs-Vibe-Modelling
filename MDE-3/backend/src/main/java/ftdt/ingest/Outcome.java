package ftdt.ingest;

/** Result of processing one message. */
@jsweet.lang.Erased
public enum Outcome {
  /** The message was valid and applied to the twin state. */
  APPLIED,
  /** The message was valid or invalid but changes nothing (ignored by the rules). */
  IGNORED,
  /** An unexpected error occurred; it was logged and the message was dropped. */
  FAILED
}
