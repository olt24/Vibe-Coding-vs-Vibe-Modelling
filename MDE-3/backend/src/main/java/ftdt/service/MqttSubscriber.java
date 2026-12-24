package ftdt.service;

import ftdt.ingest.IngestStats;
import ftdt.ingest.MessageProcessor;
import ftdt.ingest.Outcome;
import jakarta.annotation.PreDestroy;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.eclipse.paho.client.mqttv3.IMqttActionListener;
import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.IMqttToken;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttCallbackExtended;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * Receives the production line's MQTT messages (live or replayed, no difference) and hands each
 * one to the shared {@link MessageProcessor} on the client's callback thread, in the order the
 * broker delivers them. Read-only: this class never sends anything to the broker.
 *
 * <p>The subscription (topic filter {@code PLC/#}, QoS 1, persistent session, client id
 * {@code ftdt-backend}) starts when the application is ready and never blocks startup: while the
 * broker is unreachable the first connection is retried every 5 seconds; after that the client
 * reconnects by itself and subscribes again after every reconnect.
 */
@jsweet.lang.Erased
@Component
public class MqttSubscriber {

  private static final Logger LOG = Logger.getLogger(MqttSubscriber.class.getName());

  static final String CLIENT_ID = "ftdt-backend";
  static final String TOPIC_FILTER = "PLC/#";
  static final int QOS = 1;
  static final long RETRY_MILLIS = 5_000L;
  static final long COUNT_LOG_MILLIS = 10_000L;

  private final MessageProcessor processor;
  private final String brokerUrl;
  private final IngestStats stats = new IngestStats();

  private volatile MqttAsyncClient client;
  private volatile Thread connector;
  private volatile boolean stopping;
  private volatile boolean connected;

  public MqttSubscriber(MessageProcessor processor,
      @Value("${MQTT_BROKER_URL:tcp://localhost:1883}") String brokerUrl) {
    this.processor = processor;
    this.brokerUrl = brokerUrl;
  }

  /** The counters shown in the periodic log line. */
  public IngestStats stats() {
    return stats;
  }

  /** Whether the client is currently connected to the broker. */
  public boolean isConnected() {
    return connected;
  }

  /**
   * Processes one received message: the arrival time is taken now. Never throws.
   */
  public void handle(String topic, byte[] payload) {
    Outcome outcome;
    try {
      String text = payload == null ? null : new String(payload, StandardCharsets.UTF_8);
      outcome = processor.process(topic, text, LocalDateTime.now());
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Handling a message failed: " + topic, e);
      outcome = Outcome.FAILED;
    }
    stats.record(outcome);
  }

  /** Starts ingestion when the application is ready (after the database initialisation). */
  @EventListener(ApplicationReadyEvent.class)
  public void onApplicationReady() {
    start();
  }

  /** Starts the connection thread; returns at once. Calling it again has no effect. */
  public synchronized void start() {
    if (connector != null) {
      return;
    }
    stopping = false;
    Thread t = new Thread(this::connectLoop, "mqtt-connect");
    t.setDaemon(true);
    connector = t;
    t.start();
  }

  private void connectLoop() {
    MqttAsyncClient c;
    try {
      c = new MqttAsyncClient(brokerUrl, CLIENT_ID, new MemoryPersistence());
    } catch (MqttException e) {
      LOG.log(Level.SEVERE, "Cannot create the MQTT client for " + brokerUrl, e);
      return;
    }
    c.setCallback(new Callback());
    client = c;
    MqttConnectOptions options = new MqttConnectOptions();
    options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
    options.setCleanSession(false);
    options.setAutomaticReconnect(true);
    options.setConnectionTimeout(10);
    options.setKeepAliveInterval(30);
    while (!stopping) {
      try {
        LOG.info("Connecting to broker " + brokerUrl);
        c.connect(options).waitForCompletion(15_000L);
        return;
      } catch (MqttException e) {
        LOG.log(Level.WARNING, "Broker not reachable (" + e.getMessage() + "), retrying in 5 s");
        try {
          Thread.sleep(RETRY_MILLIS);
        } catch (InterruptedException ie) {
          Thread.currentThread().interrupt();
          return;
        }
      }
    }
  }

  /** Logs the message counts every 10 seconds. */
  @Scheduled(fixedRate = COUNT_LOG_MILLIS, initialDelay = COUNT_LOG_MILLIS)
  public void logCounts() {
    try {
      LOG.info(stats.line());
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Logging the message counts failed", e);
    }
  }

  /** Stops ingestion and closes the connection. */
  @PreDestroy
  public synchronized void stop() {
    stopping = true;
    Thread t = connector;
    if (t != null) {
      t.interrupt();
    }
    MqttAsyncClient c = client;
    if (c != null) {
      try {
        if (c.isConnected()) {
          c.disconnect(2_000L).waitForCompletion(3_000L);
        }
        c.close();
      } catch (MqttException e) {
        LOG.log(Level.FINE, "Closing the MQTT client failed: " + e);
      }
    }
    connected = false;
    connector = null;
    client = null;
  }

  /** Callback of the Paho client; runs on the client's single callback thread. */
  private final class Callback implements MqttCallbackExtended {

    @Override
    public void connectComplete(boolean reconnect, String serverUri) {
      connected = true;
      LOG.info((reconnect ? "Reconnected to " : "Connected to ") + serverUri);
      subscribe();
    }

    @Override
    public void connectionLost(Throwable cause) {
      connected = false;
      LOG.log(Level.WARNING, "Connection to the broker lost: " + cause);
    }

    @Override
    public void messageArrived(String topic, MqttMessage message) {
      handle(topic, message.getPayload());
    }

    @Override
    public void deliveryComplete(IMqttDeliveryToken token) {
      // nothing is sent by this client
    }
  }

  /** Subscribes without blocking the callback thread. */
  private void subscribe() {
    MqttAsyncClient c = client;
    if (c == null) {
      return;
    }
    try {
      c.subscribe(TOPIC_FILTER, QOS, null, new IMqttActionListener() {
        @Override
        public void onSuccess(IMqttToken token) {
          LOG.info("Subscribed to " + TOPIC_FILTER + " with QoS " + QOS);
        }

        @Override
        public void onFailure(IMqttToken token, Throwable e) {
          LOG.log(Level.WARNING, "Subscribing to " + TOPIC_FILTER + " failed: " + e);
        }
      });
    } catch (MqttException e) {
      LOG.log(Level.WARNING, "Subscribing to " + TOPIC_FILTER + " failed: " + e);
    }
  }
}
