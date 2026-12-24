/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.lifecycle.MqttClientDisconnectedContext;
import com.hivemq.client.mqtt.lifecycle.MqttDisconnectSource;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import com.hivemq.client.mqtt.mqtt5.lifecycle.Mqtt5ClientDisconnectedContext;
import com.hivemq.client.mqtt.mqtt5.message.publish.Mqtt5Publish;
import umlp.backendrte.service.mqtt.MqttService;

import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.Consumer;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Read-only connection to the broker of the production line. Accepted signals are passed on in
 * arrival order. Uses the client field of MontiGem's service but not its {@code connect}, which
 * fixes the port, the topic filter and a random client ID and turns messages into commands.
 */
@jsweet.lang.Erased
public class LineMqttService extends MqttService {

  private static final Logger LOG = Logger.getLogger(LineMqttService.class.getName());

  private final MqttSettings settings;
  private final SignalParser parser;
  private final Consumer<SignalEvent> sink;

  /** Reconnect attempts since the last successful connection. */
  private final AtomicInteger attempts = new AtomicInteger();
  private volatile boolean stopped;

  public LineMqttService(MqttSettings settings, SignalParser parser, Consumer<SignalEvent> sink) {
    this.settings = settings;
    this.parser = parser;
    this.sink = sink;
  }

  /** Starts connecting and returns at once, whether or not a broker is reachable. */
  public void start() {
    client = Mqtt5Client.builder()
        .identifier(settings.clientId())
        .serverHost(settings.host())
        .serverPort(settings.port())
        .addConnectedListener(context -> onConnected())
        .addDisconnectedListener(context -> onDisconnected(context))
        .buildBlocking();
    LOG.info("Connecting to MQTT broker " + settings.address() + " as " + settings.clientId());
    client.toAsync().connect(); // failures reach the disconnected listener
  }

  /** Disconnects for good. */
  public void stop() {
    stopped = true;
    if (client != null && client.getState().isConnectedOrReconnect()) {
      client.toAsync().disconnect().exceptionally(error -> null);
    }
  }

  private void onConnected() {
    attempts.set(0);
    LOG.info("Connected to MQTT broker " + settings.address());
    if (stopped) {
      client.toAsync().disconnect();
      return;
    }
    // the callback belongs to this subscription: the client drops it when the session ends
    client.toAsync().subscribeWith()
        .topicFilter(settings.topicFilter())
        .qos(MqttQos.EXACTLY_ONCE)
        .callback(this::onPublish)
        .send()
        .whenComplete((ack, error) -> {
          if (error == null) {
            LOG.info("Subscribed to " + settings.topicFilter());
          } else {
            LOG.log(Level.SEVERE, "Subscribing to " + settings.topicFilter() + " failed", error);
          }
        });
  }

  private void onDisconnected(MqttClientDisconnectedContext context) {
    if (stopped || context.getSource() == MqttDisconnectSource.USER) {
      context.getReconnector().reconnect(false);
      return;
    }
    String reason = String.valueOf(context.getCause().getMessage());
    if (attempts.get() >= settings.reconnectMaxAttempts()) {
      context.getReconnector().reconnect(false);
      LOG.severe("No connection to MQTT broker " + settings.address() + " after "
          + attempts.get() + " reconnect attempts (" + reason + "); giving up");
      return;
    }
    long delay = settings.reconnectInterval().toMillis();
    LOG.warning("No connection to MQTT broker " + settings.address() + " (" + reason + "); reconnect attempt "
        + attempts.incrementAndGet() + " of " + settings.reconnectMaxAttempts() + " in " + delay + " ms");
    ((Mqtt5ClientDisconnectedContext) context).getReconnector()
        .reconnect(true)
        .delay(delay, TimeUnit.MILLISECONDS)
        .resubscribeIfSessionExpired(false); // onConnected subscribes
  }

  private void onPublish(Mqtt5Publish publish) {
    long arrival = System.nanoTime();
    try {
      parser.parse(publish.getTopic().toString(), publish.getPayloadAsBytes(), arrival).ifPresent(sink);
    } catch (Throwable t) {
      // an exception here would end the subscription's callback
      LOG.log(Level.SEVERE, "Dropped message on " + publish.getTopic(), t);
    }
  }
}
