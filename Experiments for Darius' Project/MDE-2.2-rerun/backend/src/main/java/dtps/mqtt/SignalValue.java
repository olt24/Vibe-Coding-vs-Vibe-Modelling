/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

/** The typed content of an accepted signal. */
@jsweet.lang.Erased
public sealed interface SignalValue {

  @jsweet.lang.Erased
  record Flag(boolean value) implements SignalValue {
  }

  @jsweet.lang.Erased
  record Count(long value) implements SignalValue {
  }

  /** A string value of a signal that no monitored attribute uses. */
  @jsweet.lang.Erased
  record Text(String value) implements SignalValue {
  }

  /** The content of {@code machine_feedback}. */
  @jsweet.lang.Erased
  record Feedback(String jsonType, String status, String info) implements SignalValue {
  }

  /** An {@code isExecuting} message whose payload is empty or unreadable. */
  @jsweet.lang.Erased
  record Unreadable() implements SignalValue {
  }
}
