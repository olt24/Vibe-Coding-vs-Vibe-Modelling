/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.lifecycle.MqttClientConnectedContext;
import com.hivemq.client.mqtt.lifecycle.MqttClientDisconnectedContext;
import com.hivemq.client.mqtt.lifecycle.MqttDisconnectSource;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import com.hivemq.client.mqtt.mqtt5.message.publish.Mqtt5Publish;
import umlp.backendrte.service.mqtt.MqttService;

import java.util.Set;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.Consumer;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Receives the messages of the line from the broker and hands the accepted ones to a consumer
 * (SRS ING-3 to ING-5, REL-1, REL-2). It only subscribes and never sends anything to the line
 * (CON-3).
 *
 * <p>From MontiGem's {@link MqttService} it uses the client field only. The inherited
 * {@code connect} must not be called: it fixes port, topic filter and client ID, and it turns
 * every received message into a backend command that is executed.
 */
@jsweet.lang.Erased
public class LineMqttService extends MqttService {

  private static final Logger LOG = Logger.getLogger(LineMqttService.class.getName());
  private static final long STOP_TIMEOUT_MS = 2000;

  private final MqttSettings settings;
  private final MessageParser parser;
  private final Consumer<SignalEvent> consumer;

  /**
   * Retries made since the last successful connection. The client's own attempt count is not
   * used: before the first success it includes the first attempt, after a loss it does not.
   */
  private final AtomicInteger retries = new AtomicInteger();
  private final AtomicInteger subscriptions = new AtomicInteger();
  /** Set by each subscription, so that the first message after it is logged. */
  private final AtomicBoolean awaitingFirstMessage = new AtomicBoolean();

  private EventDispatcher dispatcher;
  private volatile boolean stopped;

  /**
   * @param machineTopics the {@code mqttTopic} of every registered machine
   * @param consumer      receives the accepted events, one at a time and in arrival order
   */
  public LineMqttService(MqttSettings settings, Set<String> machineTopics, Consumer<SignalEvent> consumer) {
    this.settings = settings;
    this.parser = new MessageParser(machineTopics);
    this.consumer = consumer;
  }

  /** Starts connecting and returns at once, whether or not the broker is reachable. */
  public synchronized void start() {
    if (client != null) {
      throw new IllegalStateException("already started");
    }
    dispatcher = new EventDispatcher(consumer);
    client = Mqtt5Client.builder()
        .identifier(settings.clientId())
        .serverHost(settings.host())
        .serverPort(settings.port())
        .addConnectedListener(this::connected)
        .addDisconnectedListener(this::disconnected)
        .buildBlocking();
    LOG.info("Connecting to the broker " + settings.url() + " as " + settings.clientId());
    // failures, and the retries, are handled by the disconnected listener
    client.toAsync().connect();
  }

  /** Disconnects for good. */
  public synchronized void stop() {
    if (client == null || stopped) {
      return;
    }
    stopped = true;
    try {
      client.toAsync().disconnect().get(STOP_TIMEOUT_MS, TimeUnit.MILLISECONDS);
    } catch (ExecutionException | TimeoutException e) {
      // not connected; the listeners see that the service is stopped
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
    dispatcher.close();
  }

  /** How often the subscription has been confirmed by the broker. */
  int subscriptionCount() {
    return subscriptions.get();
  }

  /** Accepted events that the consumer has not taken yet. */
  public int queueLength() {
    EventDispatcher current = dispatcher;
    return current == null ? 0 : current.queueLength();
  }

  private void connected(MqttClientConnectedContext context) {
    if (stopped) {
      client.toAsync().disconnect();
      return;
    }
    retries.set(0);
    LOG.info("Connected to the broker " + settings.url());
    // The consumer of the messages is renewed with each subscription: the client drops every
    // consumer when the session ends, which here is at each disconnect. Its own resubscription
    // is switched off (see disconnected), so there is never a second consumer.
    client.toAsync().subscribeWith()
        .topicFilter(settings.topicFilter())
        .qos(MqttQos.EXACTLY_ONCE)
        .callback(this::received)
        .send()
        .whenComplete((acknowledgement, error) -> {
          if (error != null) {
            LOG.log(Level.SEVERE, "Subscribing to " + settings.topicFilter() + " failed: " + reason(error));
          } else {
            awaitingFirstMessage.set(true);
            subscriptions.incrementAndGet();
            LOG.info("Subscribed to " + settings.topicFilter());
          }
        });
  }

  /**
   * After a failed or lost connection, allows up to the maximum number of retries in a row
   * (REL-2, I-12).
   */
  private void disconnected(MqttClientDisconnectedContext context) {
    var reconnector = context.getReconnector();
    if (stopped || context.getSource() == MqttDisconnectSource.USER) {
      reconnector.reconnect(false);
      return;
    }
    String problem = "No connection to the broker " + settings.url() + " (" + reason(context.getCause()) + ")";
    if (retries.get() < settings.reconnectMaxAttempts()) {
      int retry = retries.incrementAndGet();
      reconnector.reconnect(true)
          .delay(settings.reconnectIntervalMs(), TimeUnit.MILLISECONDS)
          // the connected listener subscribes; a second subscription would deliver twice
          .resubscribeIfSessionExpired(false);
      LOG.warning(problem + "; retry " + retry + " of " + settings.reconnectMaxAttempts()
          + " in " + settings.reconnectIntervalMs() + " ms");
    } else {
      reconnector.reconnect(false);
      LOG.severe(problem + "; giving up after " + settings.reconnectMaxAttempts()
          + " retries. DTPS keeps running without the broker; restart the backend to connect again.");
    }
  }

  private void received(Mqtt5Publish publish) {
    try {
      long arrival = System.nanoTime();
      String topic = publish.getTopic().toString();
      if (awaitingFirstMessage.compareAndSet(true, false)) {
        LOG.info("Receiving messages of " + settings.topicFilter());
      }
      MessageParser.Result result = parser.parse(topic, publish.getPayloadAsBytes(), arrival);
      if (result instanceof MessageParser.Accepted accepted) {
        if (accepted.problem() != null) {
          LOG.warning("Unreadable payload on " + LogText.of(topic) + ": " + LogText.of(accepted.problem()));
        }
        dispatcher.offer(accepted.event());
      } else if (result instanceof MessageParser.Rejected rejected) {
        LOG.warning("Dropped a message on " + LogText.of(topic) + ": " + LogText.of(rejected.reason()));
      } else if (result instanceof MessageParser.Ignored ignored) {
        LOG.fine(() -> "Ignored a message on " + LogText.of(topic) + ": " + ignored.reason());
      }
    } catch (Throwable e) {
      // an exception here would end the delivery of all later messages (REL-1)
      LOG.log(Level.SEVERE, "Could not handle a message", e);
    }
  }

  private static String reason(Throwable error) {
    Throwable cause = error;
    while (cause.getCause() != null && cause.getCause() != cause) {
      cause = cause.getCause();
    }
    return LogText.of(cause.getClass().getSimpleName()
        + (cause.getMessage() == null ? "" : ": " + cause.getMessage()));
  }
}
