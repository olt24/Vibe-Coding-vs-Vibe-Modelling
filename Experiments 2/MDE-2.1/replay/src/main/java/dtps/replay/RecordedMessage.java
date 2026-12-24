package dtps.replay;

/**
 * One message of the recording.
 *
 * @param payload     the recorded payload bytes; must not be modified
 * @param offsetNanos recorded time between the first message of the recording and this one
 */
record RecordedMessage(String topic, byte[] payload, int qos, boolean retain, long offsetNanos) {
}
