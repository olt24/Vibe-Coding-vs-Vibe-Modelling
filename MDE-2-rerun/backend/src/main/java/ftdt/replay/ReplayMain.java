package ftdt.replay;

import org.eclipse.paho.client.mqttv3.MqttException;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * The replay source (ING-6): publishes the recording M-1 to an MQTT broker as the line did. It is a
 * program of its own and is never started by the backend. Point it at a test broker only; FT-DT
 * never sends anything to the physical line (CON-3).
 */
public final class ReplayMain {

  private static final Logger LOG = Logger.getLogger(ReplayMain.class.getName());

  private ReplayMain() {
  }

  public static void main(String[] args) {
    System.exit(run(System.getenv()));
  }

  /** Runs the replay and returns the exit code. */
  static int run(Map<String, String> environment) {
    try {
      ReplayConfig config = ReplayConfig.from(environment);
      if (!config.enabled()) {
        LOG.info("The replay is disabled (REPLAY_ENABLED=false)");
        return 0;
      }
      List<RecordedMessage> messages = RecordingReader.read(config.file());
      LOG.info("Starting the replay of " + messages.size() + " messages from " + config.file()
          + " to " + config.brokerUrl() + ", " + config.repetitions() + " passes");
      try (MqttSink sink = new MqttSink(config.brokerUrl())) {
        sink.connect();
        new Replayer(ReplayClock.system(), sink).replay(messages, config.repetitions());
      }
      LOG.info("The replay is finished");
      return 0;
    } catch (IOException | MqttException | IllegalArgumentException e) {
      LOG.log(Level.SEVERE, "The replay failed: " + e, e);
      return 1;
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
      LOG.warning("The replay was interrupted");
      return 1;
    }
  }
}
