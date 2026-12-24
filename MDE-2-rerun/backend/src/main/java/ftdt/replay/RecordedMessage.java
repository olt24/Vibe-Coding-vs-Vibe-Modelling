package ftdt.replay;

/**
 * One line of the recording (SRS 1.4).
 *
 * @param topic the recorded topic
 * @param payload the recorded payload, unchanged
 * @param qos the recorded quality of service
 * @param retain the recorded retain flag
 * @param receiveTime the recorded receive time in Unix seconds
 * @param gapSeconds seconds since the previous message
 */
public record RecordedMessage(String topic, String payload, int qos, boolean retain,
                              double receiveTime, double gapSeconds) {

  /** The gap since the previous message in nanoseconds. */
  public long gapNanos() {
    return Math.round(gapSeconds * 1_000_000_000L);
  }
}
