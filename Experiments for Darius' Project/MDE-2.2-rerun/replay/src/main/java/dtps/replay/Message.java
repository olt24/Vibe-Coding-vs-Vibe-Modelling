package dtps.replay;

/**
 * One line of the recording.
 *
 * @param receiveTime   recorded receive time in Unix seconds
 * @param sincePrevious recorded seconds since the previous message
 */
public record Message(String topic, byte[] payload, int qos, boolean retain,
                      double receiveTime, double sincePrevious) {
}
