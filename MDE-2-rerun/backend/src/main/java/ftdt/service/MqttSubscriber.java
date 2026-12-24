package ftdt.service;

import ftdt.ingest.MessageProcessor;
import jakarta.annotation.PreDestroy;
import org.eclipse.paho.client.mqttv3.IMqttActionListener;
import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.IMqttToken;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttCallbackExtended;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Receives the messages of the line from the MQTT broker and hands them to message processing, in
 * the callback thread and therefore in arrival order. It only listens: nothing is ever sent to the
 * broker's topics (CON-3).
 */
@Component
public class MqttSubscriber {

  private static final Logger LOG = Logger.getLogger(MqttSubscriber.class.getName());

  static final String CLIENT_ID = "ftdt-backend";
  static final String TOPIC_FILTER = "PLC/#";
  private static final int QOS = 1;
  private static final int RETRY_SECONDS = 5;
  /*
   * The client doubles its delay between reconnection attempts (1, 2, 4, ... s) for as long as it is
   * below this maximum, so 4 s keeps it within RETRY_SECONDS; 5 s would let it grow to 8 s.
   */
  private static final int MAX_RECONNECT_DELAY_MS = 4000;

  /** What is done with a received message. */
  @FunctionalInterface
  interface Handler {
    MessageProcessor.Result handle(String topic, String payload, LocalDateTime arrival);
  }

  /** Numbers of received messages. */
  record Counts(long processed, long ignored) {
    long total() {
      return processed + ignored;
    }
  }

  private final Handler handler;
  private final String brokerUrl;

  private MqttAsyncClient client;
  private ScheduledExecutorService keeper;
  private volatile boolean everConnected;
  private volatile boolean subscribed;
  private boolean failureReported;

  private long processed;
  private long ignored;

  @Autowired
  public MqttSubscriber(MessageProcessor processor,
                        @Value("${MQTT_BROKER_URL:tcp://localhost:1883}") String brokerUrl) {
    this((Handler) processor::process, brokerUrl);
  }

  MqttSubscriber(Handler handler, String brokerUrl) {
    this.handler = handler;
    this.brokerUrl = brokerUrl;
  }

  /**
   * Starts listening; {@link LiveTwinSync} calls this once the application is ready and the twin
   * values are resumed. Returns at once; the connection is established and kept in the background.
   */
  public synchronized void start() {
    if (client != null) {
      return;
    }
    try {
      client = new MqttAsyncClient(brokerUrl, CLIENT_ID, new MemoryPersistence());
    } catch (MqttException | IllegalArgumentException e) {
      LOG.log(Level.SEVERE, "No messages are received: unusable MQTT_BROKER_URL " + brokerUrl, e);
      return;
    }
    client.setCallback(new Callback());
    keeper = Executors.newSingleThreadScheduledExecutor(task -> {
      Thread thread = new Thread(task, "mqtt-keeper");
      thread.setDaemon(true);
      return thread;
    });
    keeper.scheduleWithFixedDelay(this::keepListening, 0, RETRY_SECONDS, TimeUnit.SECONDS);
  }

  /**
   * Establishes the first connection and renews a failed subscription. Connections lost later are
   * re-established by the client itself.
   */
  private void keepListening() {
    try {
      if (!everConnected && !client.isConnected()) {
        client.connect(options()).waitForCompletion();
      } else if (client.isConnected() && !subscribed) {
        subscribe();
      }
    } catch (Exception e) {
      Level level = failureReported ? Level.FINE : Level.WARNING;
      failureReported = true;
      LOG.log(level, "Cannot reach the MQTT broker " + brokerUrl + " (" + e
          + "), trying again every " + RETRY_SECONDS + " s");
    }
  }

  private static MqttConnectOptions options() {
    MqttConnectOptions options = new MqttConnectOptions();
    options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
    options.setCleanSession(false);
    options.setAutomaticReconnect(true);
    options.setMaxReconnectDelay(MAX_RECONNECT_DELAY_MS);
    options.setConnectionTimeout(RETRY_SECONDS);
    return options;
  }

  private void subscribe() {
    try {
      client.subscribe(TOPIC_FILTER, QOS, null, new IMqttActionListener() {
        @Override
        public void onSuccess(IMqttToken token) {
          subscribed = true;
          LOG.info("Subscribed to " + TOPIC_FILTER);
        }

        @Override
        public void onFailure(IMqttToken token, Throwable cause) {
          LOG.warning("Could not subscribe to " + TOPIC_FILTER + ": " + cause);
        }
      });
    } catch (MqttException e) {
      LOG.warning("Could not subscribe to " + TOPIC_FILTER + ": " + e);
    }
  }

  /** Handles one message; a failure never reaches the client, which would drop the connection. */
  void receive(String topic, byte[] payload) {
    MessageProcessor.Result result = MessageProcessor.Result.IGNORED;
    try {
      result = handler.handle(topic, new String(payload, StandardCharsets.UTF_8), LocalDateTime.now());
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Processing a message on topic " + topic + " failed", e);
    }
    count(result);
  }

  private synchronized void count(MessageProcessor.Result result) {
    if (result == MessageProcessor.Result.ACCEPTED) {
      processed++;
    } else {
      ignored++;
    }
  }

  synchronized Counts counts() {
    return new Counts(processed, ignored);
  }

  boolean isListening() {
    return subscribed && client != null && client.isConnected();
  }

  @Scheduled(fixedRate = 10_000, initialDelay = 10_000)
  public void logCounts() {
    try {
      Counts counts = counts();
      LOG.info("MQTT messages: processed=" + counts.processed() + " ignored=" + counts.ignored()
          + " total=" + counts.total());
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Could not log the message counts", e);
    }
  }

  /** Disconnects. The broker keeps the session, as the client asked for a persistent one. */
  @PreDestroy
  public void stop() {
    MqttAsyncClient current;
    synchronized (this) {
      current = client;
      if (keeper != null) {
        keeper.shutdownNow();
      }
    }
    if (current == null) {
      return;
    }
    // not synchronized: the callback thread may need this object while the client shuts down
    try {
      if (current.isConnected()) {
        current.disconnect().waitForCompletion(2000);
      } else {
        current.disconnectForcibly(0, 1000);
      }
    } catch (MqttException e) {
      LOG.fine("Disconnecting failed: " + e);
    }
    try {
      current.close(true);
    } catch (MqttException e) {
      LOG.fine("Closing the MQTT client failed: " + e);
    }
  }

  private final class Callback implements MqttCallbackExtended {

    @Override
    public void connectComplete(boolean reconnect, String serverUri) {
      everConnected = true;
      failureReported = false;
      subscribed = false;
      LOG.info((reconnect ? "MQTT broker reconnected: " : "MQTT broker connected: ") + serverUri);
      subscribe();
    }

    @Override
    public void connectionLost(Throwable cause) {
      subscribed = false;
      LOG.warning("MQTT broker connection lost: " + brokerUrl + " (" + cause + ")");
    }

    @Override
    public void messageArrived(String topic, MqttMessage message) {
      receive(topic, message.getPayload());
    }

    @Override
    public void deliveryComplete(IMqttDeliveryToken token) {
      // nothing is ever sent
    }
  }
}
