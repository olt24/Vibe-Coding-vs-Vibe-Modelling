package ftdt.replay;

import java.io.IOException;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * The replay source: publishes the recording M-1 to an MQTT broker (SRS ING-6). A standalone
 * program, not started by the backend and without Spring or database access. Configuration
 * comes from the environment, see {@link ReplayConfig}.
 *
 * <p>Exit codes: 0 done or disabled, 2 invalid configuration, 3 recording unreadable.
 */
@jsweet.lang.Erased
public final class ReplayMain {

  private static final Logger LOG = Logger.getLogger(ReplayMain.class.getName());

  static final int EXIT_OK = 0;
  static final int EXIT_BAD_CONFIG = 2;
  static final int EXIT_BAD_FILE = 3;

  private ReplayMain() {
  }

  public static void main(String[] args) {
    System.exit(execute(System.getenv()));
  }

  /** Runs the replay for the given environment and returns the exit code. */
  static int execute(Map<String, String> env) {
    ReplayConfig config;
    try {
      config = ReplayConfig.from(env);
    } catch (IllegalArgumentException e) {
      LOG.severe("Invalid configuration: " + e.getMessage());
      return EXIT_BAD_CONFIG;
    }
    if (!config.enabled()) {
      LOG.info("Replay is disabled (REPLAY_ENABLED=false); exiting");
      return EXIT_OK;
    }
    List<ReplayMessage> messages;
    try {
      messages = ReplayFile.read(Paths.get(config.file()));
    } catch (IOException | IllegalArgumentException e) {
      LOG.severe("Cannot read the recording " + config.file() + ": " + e.getMessage());
      return EXIT_BAD_FILE;
    }
    LOG.info("Replay starting: " + messages.size() + " messages from " + config.file()
        + " to " + config.brokerUrl() + ", " + config.repetitions() + " passes");

    try (PahoSink sink = new PahoSink(config.brokerUrl())) {
      final ReplayRunner runner = new ReplayRunner(messages, sink, ReplayClock.SYSTEM,
          config.repetitions(), pass -> LOG.info("Replay pass " + pass));
      Runtime.getRuntime().addShutdownHook(new Thread(runner::stop));
      sink.connectWithRetry();
      runner.run();
      LOG.info("Replay finished");
      return EXIT_OK;
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
      LOG.info("Replay interrupted");
      return EXIT_OK;
    } catch (Exception e) {
      LOG.log(Level.SEVERE, "Replay failed", e);
      return 1;
    }
  }
}
