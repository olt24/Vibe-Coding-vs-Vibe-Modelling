package dtps.replay;

/**
 * One line of the recording.
 *
 * @param offsetNanos receive time of this message minus the receive time of the first message
 */
public record RecordedMessage(String topic, byte[] payload, int qos, boolean retain, long offsetNanos) {
}
