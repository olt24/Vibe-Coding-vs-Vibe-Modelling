package ftdt.replay;

/** One recorded MQTT message of the recording M-1. */
@jsweet.lang.Erased
public final class ReplayMessage {

  private final String topic;
  private final String payload;
  private final boolean retain;
  private final double delaySeconds;

  public ReplayMessage(String topic, String payload, boolean retain, double delaySeconds) {
    this.topic = topic;
    this.payload = payload;
    this.retain = retain;
    this.delaySeconds = delaySeconds;
  }

  public String topic() {
    return topic;
  }

  /** The payload text, exactly as recorded (a JSON text). */
  public String payload() {
    return payload;
  }

  /** The recorded retain flag. */
  public boolean retain() {
    return retain;
  }

  /** Recorded seconds since the previous message of the original capture. */
  public double delaySeconds() {
    return delaySeconds;
  }
}
