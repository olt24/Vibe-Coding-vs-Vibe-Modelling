package ftdt.replay;

import java.nio.charset.StandardCharsets;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttCallbackExtended;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;

/**
 * Publishes replayed messages to an MQTT 3.1.1 broker with QoS 1 and the recorded retain flag.
 * The client reconnects by itself after a connection loss; a publish while disconnected fails
 * and the {@link ReplayRunner} retries it.
 */
@jsweet.lang.Erased
public final class PahoSink implements MessageSink, AutoCloseable {

  private static final Logger LOG = Logger.getLogger(PahoSink.class.getName());

  static final String CLIENT_ID = "ftdt-replay";
  static final int QOS = 1;
  static final long INITIAL_CONNECT_RETRY_MILLIS = 5_000L;

  private final String brokerUrl;
  private final MqttClient client;
  private final MqttConnectOptions options;

  public PahoSink(String brokerUrl) throws MqttException {
    this.brokerUrl = brokerUrl;
    this.client = new MqttClient(brokerUrl, CLIENT_ID, new MemoryPersistence());
    this.options = new MqttConnectOptions();
    options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
    options.setCleanSession(true);
    options.setAutomaticReconnect(true);
    options.setConnectionTimeout(10);
    options.setKeepAliveInterval(30);
    client.setCallback(new MqttCallbackExtended() {
      @Override
      public void connectComplete(boolean reconnect, String serverUri) {
        LOG.info((reconnect ? "Reconnected to " : "Connected to ") + serverUri);
      }

      @Override
      public void connectionLost(Throwable cause) {
        LOG.log(Level.WARNING, "Connection to the broker lost: " + cause);
      }

      @Override
      public void messageArrived(String topic, MqttMessage message) {
        // the replay source only publishes
      }

      @Override
      public void deliveryComplete(IMqttDeliveryToken token) {
        // QoS 1 publish is synchronous; nothing to do
      }
    });
  }

  /** Connects, retrying every 5 seconds until the broker is reachable. */
  public void connectWithRetry() throws InterruptedException {
    while (!client.isConnected()) {
      try {
        LOG.info("Connecting to broker " + brokerUrl);
        client.connect(options);
      } catch (MqttException e) {
        LOG.log(Level.WARNING, "Broker not reachable (" + e.getMessage() + "), retrying in 5 s");
        Thread.sleep(INITIAL_CONNECT_RETRY_MILLIS);
      }
    }
  }

  @Override
  public void publish(ReplayMessage m) throws MqttException {
    MqttMessage message = new MqttMessage(m.payload().getBytes(StandardCharsets.UTF_8));
    message.setQos(QOS);
    message.setRetained(m.retain());
    client.publish(m.topic(), message);
  }

  @Override
  public void close() {
    try {
      if (client.isConnected()) {
        client.disconnect(2_000);
      }
      client.close();
    } catch (MqttException e) {
      LOG.log(Level.FINE, "Closing the MQTT client failed: " + e);
    }
  }
}
