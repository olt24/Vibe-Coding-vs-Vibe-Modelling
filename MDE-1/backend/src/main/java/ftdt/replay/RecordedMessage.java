/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

/**
 * One message of the recording: topic, payload, retain flag and the time that passed since the
 * previous message, in nanoseconds. The recorded QoS is not part of it; messages are always
 * published with QoS 1.
 */
@jsweet.lang.Erased
public final class RecordedMessage {

  private final String topic;
  private final String payload;
  private final boolean retained;
  private final long gapNanos;

  public RecordedMessage(String topic, String payload, boolean retained, long gapNanos) {
    this.topic = topic;
    this.payload = payload;
    this.retained = retained;
    this.gapNanos = gapNanos;
  }

  public String getTopic() {
    return topic;
  }

  public String getPayload() {
    return payload;
  }

  public boolean isRetained() {
    return retained;
  }

  /** Time since the previous message of the recording. */
  public long getGapNanos() {
    return gapNanos;
  }
}
