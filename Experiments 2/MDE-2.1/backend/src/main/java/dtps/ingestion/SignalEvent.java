/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

/**
 * An accepted message of a registered machine.
 *
 * @param machineTopic topic segments 1 to 4, the {@code mqttTopic} of the monitored machine
 * @param signal       the last topic segment
 * @param arrivalNanos {@link System#nanoTime()} when the message arrived
 */
@jsweet.lang.Erased
public record SignalEvent(String machineTopic, String signal, SignalValue value, long arrivalNanos) {
}
