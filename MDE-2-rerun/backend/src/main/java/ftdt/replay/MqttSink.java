package ftdt.replay;

import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttCallbackExtended;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;

import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Publishes replayed messages to the broker with QoS 1 without waiting for each acknowledgement, so
 * that the spacing does not depend on the network. Unacknowledged messages survive a reconnect.
 */
final class MqttSink implements MessageSink, AutoCloseable {

  private static final Logger LOG = Logger.getLogger(MqttSink.class.getName());

  private static final String CLIENT_ID = "ftdt-replay";
  private static final int QOS = 1;
  private static final int MAX_IN_FLIGHT = 1000;
  private static final int RETRY_CONNECT_MS = 5000;

  private final String brokerUrl;
  private final MqttAsyncClient client;
  private final AtomicBoolean connectionWasLost = new AtomicBoolean();

  MqttSink(String brokerUrl) throws MqttException {
    this.brokerUrl = brokerUrl;
    this.client = new MqttAsyncClient(brokerUrl, CLIENT_ID, new MemoryPersistence());
    client.setCallback(new MqttCallbackExtended() {
      @Override
      public void connectComplete(boolean reconnect, String serverUri) {
        LOG.info((reconnect ? "Reconnected to " : "Connected to ") + serverUri);
      }

      @Override
      public void connectionLost(Throwable cause) {
        connectionWasLost.set(true);
        LOG.log(Level.WARNING, "Connection to " + MqttSink.this.brokerUrl + " lost: " + cause);
      }

      @Override
      public void messageArrived(String topic, MqttMessage message) {
        // the replay source subscribes to nothing
      }

      @Override
      public void deliveryComplete(IMqttDeliveryToken token) {
        // acknowledgements need no handling
      }
    });
  }

  /** Connects, waiting for the broker as long as necessary. */
  void connect() throws InterruptedException {
    MqttConnectOptions options = new MqttConnectOptions();
    options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
    options.setCleanSession(false);
    options.setAutomaticReconnect(true);
    options.setMaxReconnectDelay(RETRY_CONNECT_MS);
    options.setMaxInflight(MAX_IN_FLIGHT);
    options.setConnectionTimeout(5);
    while (true) {
      try {
        client.connect(options).waitForCompletion();
        return;
      } catch (MqttException e) {
        LOG.warning("Cannot reach " + brokerUrl + " (" + e + "), retrying in " + RETRY_CONNECT_MS / 1000 + " s");
        Thread.sleep(RETRY_CONNECT_MS);
      }
    }
  }

  @Override
  public boolean publish(RecordedMessage message) throws InterruptedException {
    byte[] payload = message.payload().getBytes(StandardCharsets.UTF_8);
    boolean interrupted = false;
    while (true) {
      interrupted |= connectionWasLost.getAndSet(false);
      if (!client.isConnected()) {
        interrupted = true;
        Thread.sleep(100);
        continue;
      }
      if (interrupted && !awaitAcknowledgements()) {
        continue;
      }
      try {
        client.publish(message.topic(), payload, QOS, message.retain());
        return interrupted;
      } catch (MqttException e) {
        if (e.getReasonCode() == MqttException.REASON_CODE_MAX_INFLIGHT) {
          Thread.sleep(5);
        } else {
          LOG.warning("Publishing failed, trying again: " + e);
          interrupted = true;
          Thread.sleep(500);
        }
      }
    }
  }

  /**
   * Waits until the broker acknowledged everything sent so far, so that resent messages stay ahead of
   * new ones.
   *
   * @return false if the connection was lost while waiting
   */
  private boolean awaitAcknowledgements() throws InterruptedException {
    while (client.getPendingDeliveryTokens().length > 0) {
      if (!client.isConnected()) {
        return false;
      }
      Thread.sleep(10);
    }
    return true;
  }

  /** Delivers what is still unacknowledged and disconnects. */
  @Override
  public void close() throws MqttException {
    try {
      if (client.isConnected()) {
        awaitAcknowledgements();
        client.disconnect().waitForCompletion();
      }
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    } finally {
      client.close(true);
    }
  }
}
