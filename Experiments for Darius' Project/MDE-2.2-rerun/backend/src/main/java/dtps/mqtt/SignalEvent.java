/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

/**
 * An accepted message of a registered machine.
 *
 * @param machineTopic segments 1–4 of the message topic, the machine's {@code mqttTopic}
 * @param signal       the last topic segment
 * @param value        the payload's {@code value}
 * @param arrivalNanos {@link System#nanoTime()} when the message arrived
 */
@jsweet.lang.Erased
public record SignalEvent(String machineTopic, String signal, SignalValue value, long arrivalNanos) {
}
