package com.SE.Vibe.replay;

/**
 * One message of a recording.
 *
 * @param topic       MQTT topic as recorded
 * @param payload     payload text as recorded
 * @param qos         MQTT quality of service
 * @param retained    MQTT retain flag
 * @param offsetNanos receive time relative to the first message of the recording
 */
record RecordedMessage(String topic, String payload, int qos, boolean retained, long offsetNanos) {
}
