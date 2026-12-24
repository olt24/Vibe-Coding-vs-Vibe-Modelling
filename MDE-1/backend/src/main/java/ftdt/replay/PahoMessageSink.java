/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import java.nio.charset.StandardCharsets;
import java.util.UUID;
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
 * Publishes to an MQTT 3.1.1 broker with the synchronous Paho client: QoS 1, the retain flag of
 * the recording, automatic reconnect. {@link #publish} returns once the broker has acknowledged
 * the message, which gives the player natural back-pressure.
 */
@jsweet.lang.Erased
public final class PahoMessageSink implements MessageSink {

  private static final Logger LOG = Logger.getLogger(PahoMessageSink.class.getName());

  private static final int QOS = 1;
  private static final long CONNECT_RETRY_MILLIS = 5_000L;
  private static final long POLL_MILLIS = 100L;
  private static final long WAIT_LOG_MILLIS = 10_000L;

  private final String brokerUrl;
  private final MqttClient client;
  private final MqttConnectOptions options;
  private volatile boolean everConnected;

  public PahoMessageSink(String brokerUrl) {
    this.brokerUrl = brokerUrl;
    try {
      this.client = new MqttClient(brokerUrl, "ftdt-replay-" + UUID.randomUUID(),
          new MemoryPersistence());
    } catch (MqttException e) {
      throw new IllegalArgumentException("Invalid broker URL " + brokerUrl + ": "
          + e.getMessage(), e);
    }
    this.options = new MqttConnectOptions();
    options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
    options.setCleanSession(true);
    options.setAutomaticReconnect(true);
    options.setConnectionTimeout(10);
    options.setKeepAliveInterval(30);
    client.setCallback(new MqttCallbackExtended() {
      @Override
      public void connectComplete(boolean reconnect, String serverUri) {
        if (reconnect) {
          LOG.info("Reconnected to the broker " + serverUri);
        } else {
          LOG.info("Connected to the broker " + serverUri);
        }
      }

      @Override
      public void connectionLost(Throwable cause) {
        LOG.warning("Connection to the broker lost: "
            + (cause == null ? "unknown reason" : cause.getMessage()));
      }

      @Override
      public void messageArrived(String topic, MqttMessage message) {
        // The replay source only publishes.
      }

      @Override
      public void deliveryComplete(IMqttDeliveryToken token) {
        // Delivery is awaited by the synchronous publish.
      }
    });
  }

  @Override
  public void publish(RecordedMessage message) throws PublishFailedException {
    MqttMessage mqttMessage = new MqttMessage(message.getPayload().getBytes(StandardCharsets.UTF_8));
    mqttMessage.setQos(QOS);
    mqttMessage.setRetained(message.isRetained());
    try {
      client.publish(message.getTopic(), mqttMessage);
    } catch (MqttException e) {
      throw new PublishFailedException(e.getMessage(), e);
    }
  }

  /**
   * Connects for the first time, retrying every 5 seconds until the broker answers; later it
   * waits for the automatic reconnect of the client.
   */
  @Override
  public void awaitConnected() throws InterruptedException {
    long waited = 0;
    while (!client.isConnected()) {
      if (!everConnected) {
        try {
          client.connect(options);
          everConnected = true;
          continue;
        } catch (MqttException e) {
          LOG.warning("Cannot connect to the broker " + brokerUrl + " (" + e.getMessage()
              + "); trying again in " + CONNECT_RETRY_MILLIS / 1000 + " s");
          Thread.sleep(CONNECT_RETRY_MILLIS);
        }
      } else {
        Thread.sleep(POLL_MILLIS);
        waited += POLL_MILLIS;
        if (waited % WAIT_LOG_MILLIS == 0) {
          LOG.info("Still waiting for the broker " + brokerUrl + " to come back");
        }
      }
    }
  }

  @Override
  public void close() {
    try {
      if (client.isConnected()) {
        client.disconnect();
      }
      client.close();
    } catch (MqttException e) {
      LOG.log(Level.FINE, "Error while closing the MQTT client", e);
    }
  }
}
