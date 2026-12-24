/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

/** The typed {@code value} of a signal's payload. */
@jsweet.lang.Erased
public sealed interface SignalValue {

  @jsweet.lang.Erased
  record Flag(boolean value) implements SignalValue {
  }

  @jsweet.lang.Erased
  record IntegerValue(long value) implements SignalValue {
  }

  /** The value of a signal without a rule in SRS Table 3.1 that carries a text. */
  @jsweet.lang.Erased
  record Text(String value) implements SignalValue {
  }

  /** The value of {@code machine_feedback}. */
  @jsweet.lang.Erased
  record Feedback(String jsonType, String status, String info) implements SignalValue {
  }

  /** An {@code isExecuting} payload that holds no boolean; it sets the machine to ERROR. */
  @jsweet.lang.Erased
  record Unreadable() implements SignalValue {
  }
}
