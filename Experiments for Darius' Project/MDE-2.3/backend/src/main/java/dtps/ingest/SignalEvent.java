package dtps.ingest;

/**
 * An accepted message of a registered machine.
 *
 * @param machineTopic the topic of the monitored machine
 * @param arrivalNanos {@link System#nanoTime()} when the message arrived
 */
public record SignalEvent(String machineTopic, String signal, SignalValue value, long arrivalNanos) {
}
