/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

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
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.core.annotation.Order;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * Receives the messages of the production line from the MQTT broker and hands each one to the
 * shared message processor (SRS ING-1, ING-7, ING-9).
 *
 * <p>The subscriber only receives. It starts when the application is ready, in its own thread,
 * so the backend starts even if the broker is not reachable: the first connection is retried
 * every 5 seconds, later outages are handled by the automatic reconnect of the client. The
 * subscription is made on every connection, because a broker that was restarted has lost it.
 * Paho delivers all messages on one callback thread, which keeps the arrival order.
 */
@Component
@jsweet.lang.Erased
public class MqttSubscriber {

  static final String TOPIC_FILTER = "PLC/#";
  static final int QOS = 1;
  static final String CLIENT_ID = "ftdt-backend";
  static final long CONNECT_RETRY_MILLIS = 5_000L;

  private static final Logger LOG = Logger.getLogger(MqttSubscriber.class.getName());

  /** What happens to a received message; the shared processor in production. */
  interface MessageHandler {
    void handle(String topic, String payload, LocalDateTime arrival);
  }

  private final MessageIngest ingest;
  private final String brokerUrl;
  private final MessageHandler handler;

  private final Object lock = new Object();
  private long handlerFailures;
  private MqttAsyncClient client;
  private Thread connectThread;
  private volatile boolean stopped;

  @Autowired
  public MqttSubscriber(MessageIngest ingest,
      @Value("${MQTT_BROKER_URL:tcp://localhost:1883}") String brokerUrl) {
    this(ingest, brokerUrl, (topic, payload, arrival) ->
        ingest.getProcessor().process(topic, payload, arrival));
  }

  MqttSubscriber(MessageIngest ingest, String brokerUrl, MessageHandler handler) {
    this.ingest = ingest;
    this.brokerUrl = brokerUrl;
    this.handler = handler;
  }

  /**
   * Starts the connection in a background thread; returns at once. Runs after the live twins have
   * been resumed from their snapshots, which listens to the same event with a lower order.
   */
  @EventListener(ApplicationReadyEvent.class)
  @Order(100)
  public void start() {
    synchronized (lock) {
      if (connectThread != null) {
        return;
      }
      stopped = false;
      try {
        client = new MqttAsyncClient(brokerUrl, CLIENT_ID, new MemoryPersistence());
      } catch (MqttException | IllegalArgumentException e) {
        LOG.severe("MQTT subscriber not started, invalid broker address " + brokerUrl + ": "
            + e.getMessage());
        return;
      }
      client.setCallback(new Callback());
      connectThread = new Thread(this::connectUntilConnected, "ftdt-mqtt-connect");
      connectThread.setDaemon(true);
      connectThread.start();
      LOG.info("MQTT subscriber starting for " + brokerUrl);
    }
  }

  /** Stops connection attempts and disconnects. */
  @PreDestroy
  public void stop() {
    Thread thread;
    MqttAsyncClient current;
    synchronized (lock) {
      stopped = true;
      thread = connectThread;
      current = client;
      connectThread = null;
      client = null;
    }
    if (thread != null) {
      thread.interrupt();
      try {
        thread.join(5_000L);
      } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
      }
    }
    if (current != null) {
      try {
        if (current.isConnected()) {
          current.disconnect().waitForCompletion(5_000L);
        }
        current.close();
        LOG.info("MQTT subscriber stopped");
      } catch (MqttException e) {
        LOG.log(Level.WARNING, "Error while stopping the MQTT subscriber", e);
      }
    }
  }

  public boolean isConnected() {
    synchronized (lock) {
      return client != null && client.isConnected();
    }
  }

  /** The thread that makes the first connection; null if not started or stopped. */
  Thread getConnectThread() {
    synchronized (lock) {
      return connectThread;
    }
  }

  private MqttConnectOptions options() {
    MqttConnectOptions options = new MqttConnectOptions();
    options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
    options.setCleanSession(false);
    options.setAutomaticReconnect(true);
    options.setConnectionTimeout(10);
    options.setKeepAliveInterval(30);
    return options;
  }

  /** The first connection is retried here; later outages are handled by the client itself. */
  private void connectUntilConnected() {
    MqttAsyncClient current;
    synchronized (lock) {
      current = client;
    }
    while (!stopped && current != null) {
      try {
        current.connect(options()).waitForCompletion();
        return;
      } catch (MqttException e) {
        if (stopped) {
          return;
        }
        LOG.warning("Cannot connect to the broker " + brokerUrl + " (" + e.getMessage()
            + "); trying again in " + CONNECT_RETRY_MILLIS / 1000 + " s");
        try {
          Thread.sleep(CONNECT_RETRY_MILLIS);
        } catch (InterruptedException interrupted) {
          return;
        }
      }
    }
  }

  private void subscribe() {
    MqttAsyncClient current;
    synchronized (lock) {
      current = client;
    }
    if (current == null) {
      return;
    }
    try {
      current.subscribe(TOPIC_FILTER, QOS, null, new IMqttActionListener() {
        @Override
        public void onSuccess(IMqttToken token) {
          LOG.info("Subscribed to " + TOPIC_FILTER + " with QoS " + QOS);
        }

        @Override
        public void onFailure(IMqttToken token, Throwable cause) {
          LOG.warning("Subscription to " + TOPIC_FILTER + " failed: "
              + (cause == null ? "unknown reason" : cause.getMessage()));
        }
      });
    } catch (MqttException e) {
      LOG.log(Level.WARNING, "Cannot subscribe to " + TOPIC_FILTER, e);
    }
  }

  /**
   * Hands one received message to the handler. Never throws: an exception that left the
   * callback would make the client drop the connection.
   */
  void handleMessage(String topic, byte[] payload) {
    try {
      String text = new String(payload, StandardCharsets.UTF_8);
      handler.handle(topic, text, LocalDateTime.now());
    } catch (RuntimeException e) {
      synchronized (lock) {
        handlerFailures++;
      }
      LOG.log(Level.WARNING, "Failed to handle a message on " + topic, e);
    }
  }

  /** One line with the message counts and the connection state. */
  String statsLine() {
    long failures;
    synchronized (lock) {
      failures = handlerFailures;
    }
    long errors = ingest.getProcessor().getErrors() + failures;
    long total = ingest.getProcessor().getTotal() + failures;
    return "MQTT messages: processed=" + ingest.getProcessor().getProcessed()
        + " ignored=" + ingest.getProcessor().getIgnored() + " errors=" + errors
        + " total=" + total + " connected=" + isConnected();
  }

  /** Logs {@link #statsLine()} every 10 seconds; a failure is logged and does not stop it. */
  @Scheduled(fixedRate = 10_000)
  public void logStatistics() {
    try {
      LOG.info(statsLine());
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "Could not produce the MQTT statistics line", e);
    }
  }

  private final class Callback implements MqttCallbackExtended {

    @Override
    public void connectComplete(boolean reconnect, String serverUri) {
      LOG.info((reconnect ? "Reconnected to the broker " : "Connected to the broker ")
          + serverUri);
      subscribe();
    }

    @Override
    public void connectionLost(Throwable cause) {
      LOG.warning("Connection to the broker lost: "
          + (cause == null ? "unknown reason" : cause.getMessage()));
    }

    @Override
    public void messageArrived(String topic, MqttMessage message) {
      handleMessage(topic, message.getPayload());
    }

    @Override
    public void deliveryComplete(IMqttDeliveryToken token) {
      // The subscriber only receives.
    }
  }
}
