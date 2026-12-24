package dtps.ingest;

import com.hivemq.client.mqtt.lifecycle.MqttClientDisconnectedContext;
import com.hivemq.client.mqtt.lifecycle.MqttDisconnectSource;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import umlp.backendrte.service.mqtt.MqttService;

import java.util.OptionalInt;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.Semaphore;
import java.util.concurrent.TimeUnit;

/**
 * Receives the messages of the production line. It only ever subscribes.
 *
 * <p>Uses the HiveMQ client of MontiGem's {@link MqttService}. The inherited {@code connect} is not
 * used, because it fixes port, topic filter and client ID and does not reconnect.
 */
public final class LineMqttService extends MqttService {

  private static final Logger LOG = LoggerFactory.getLogger(LineMqttService.class);

  private final MqttSettings settings;
  private final IngestionPipeline pipeline;
  private final ReconnectPolicy policy;
  private final Semaphore confirmedSubscriptions = new Semaphore(0);
  private final CompletableFuture<Void> givenUp = new CompletableFuture<>();
  private volatile boolean stopping;

  public LineMqttService(MqttSettings settings, IngestionPipeline pipeline) {
    this.settings = settings;
    this.pipeline = pipeline;
    this.policy = new ReconnectPolicy(settings.reconnectMaxAttempts());
  }

  /** Starts processing and connects in the background. */
  public void start() {
    pipeline.start();
    client = Mqtt5Client.builder()
        .identifier(settings.clientId())
        .serverHost(settings.url().getHost())
        .serverPort(settings.url().getPort())
        .addConnectedListener(context -> onConnected())
        .addDisconnectedListener(this::onDisconnected)
        .buildBlocking();
    LOG.info("Connecting to the broker {} as '{}'", settings.url(), settings.clientId());
    client.toAsync().connect();
  }

  public void stop() {
    stopping = true;
    if (client != null && client.getState().isConnected()) {
      client.toAsync().disconnect();
    }
    pipeline.stop();
  }

  /** Waits for the next confirmed subscription; there is one per successful connection. */
  boolean awaitSubscription(long timeout, TimeUnit unit) throws InterruptedException {
    return confirmedSubscriptions.tryAcquire(timeout, unit);
  }

  /** Completes when no reconnect attempt is left. */
  CompletableFuture<Void> givenUp() {
    return givenUp;
  }

  private void onConnected() {
    if (stopping) {
      client.toAsync().disconnect();
      return;
    }
    policy.connected();
    LOG.info("Connected to the broker {}", settings.url());
    // The session ends with every lost connection and takes the subscription and its callback with it,
    // so both are set up anew each time.
    client.toAsync().subscribeWith()
        .topicFilter(settings.topicFilter())
        .callback(message -> pipeline.enqueue(message.getTopic().toString(), message.getPayloadAsBytes()))
        .send()
        .whenComplete((acknowledgement, error) -> {
          if (error != null) {
            LOG.error("Could not subscribe to '{}'", settings.topicFilter(), error);
          } else {
            LOG.info("Subscribed to '{}'", settings.topicFilter());
            confirmedSubscriptions.release();
          }
        });
  }

  private void onDisconnected(MqttClientDisconnectedContext context) {
    if (stopping || context.getSource() == MqttDisconnectSource.USER) {
      context.getReconnector().reconnect(false);
      return;
    }
    OptionalInt attempt = policy.nextAttempt();
    if (attempt.isPresent()) {
      LOG.warn("No connection to the broker {} ({}). Reconnect attempt {} of {} in {} ms", settings.url(),
          context.getCause().getMessage(), attempt.getAsInt(), settings.reconnectMaxAttempts(),
          settings.reconnectIntervalMs());
      context.getReconnector()
          .resubscribeIfSessionExpired(false)  // the connected listener subscribes; both would deliver twice
          .reconnect(true)
          .delay(settings.reconnectIntervalMs(), TimeUnit.MILLISECONDS);
    } else {
      LOG.error("No connection to the broker {} ({}). Giving up after {} reconnect attempts", settings.url(),
          context.getCause().getMessage(), settings.reconnectMaxAttempts());
      context.getReconnector().reconnect(false);
      givenUp.complete(null);
    }
  }
}
