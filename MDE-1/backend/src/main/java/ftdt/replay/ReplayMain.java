/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import java.nio.file.Paths;
import java.util.List;
import java.util.function.Function;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Standalone replay source: publishes the recording M-1 to the MQTT broker with the recorded
 * topics, payloads, order, spacing and retain flags, and repeats it. Not a Spring bean and not
 * started by the backend; run it from the backend jar through the PropertiesLauncher of the
 * boot loader with {@code -Dloader.main=ftdt.replay.ReplayMain}.
 *
 * <p>Exit codes: 0 after the last pass or when disabled, 1 for invalid configuration or an
 * unreadable recording, 130 when interrupted.
 */
@jsweet.lang.Erased
public final class ReplayMain {

  private static final Logger LOG = Logger.getLogger(ReplayMain.class.getName());

  static final int EXIT_OK = 0;
  static final int EXIT_ERROR = 1;
  static final int EXIT_INTERRUPTED = 130;

  private ReplayMain() {
  }

  public static void main(String[] args) {
    int code = run(System::getenv, PahoMessageSink::new, new SystemClock());
    System.exit(code);
  }

  /**
   * Runs the replay and returns the exit code. The environment lookup, the sink factory and the
   * clock are parameters so that tests can run it without a broker and without waiting.
   */
  static int run(Function<String, String> environment, Function<String, MessageSink> sinkFactory,
      Clock clock) {
    ReplayConfig config;
    try {
      config = ReplayConfig.from(environment);
    } catch (IllegalArgumentException e) {
      LOG.severe("Invalid configuration: " + e.getMessage());
      return EXIT_ERROR;
    }
    if (!config.isEnabled()) {
      LOG.info("The replay source is disabled (REPLAY_ENABLED=false); exiting.");
      return EXIT_OK;
    }
    LOG.info("Replay source starting: " + config);

    List<RecordedMessage> messages;
    try {
      messages = RecordingReader.read(Paths.get(config.getFile()));
    } catch (RecordingException e) {
      LOG.severe(e.getMessage());
      return EXIT_ERROR;
    }
    LOG.info("Read " + messages.size() + " messages from " + config.getFile());

    MessageSink sink;
    try {
      sink = sinkFactory.apply(config.getBrokerUrl());
    } catch (IllegalArgumentException e) {
      LOG.severe(e.getMessage());
      return EXIT_ERROR;
    }
    try {
      sink.awaitConnected();
      long passes = new ReplayPlayer(clock, sink).play(messages, config.getRepetitions());
      LOG.info("Replay finished after " + passes + " passes");
      return EXIT_OK;
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
      LOG.info("Replay interrupted");
      return EXIT_INTERRUPTED;
    } catch (RuntimeException e) {
      LOG.log(Level.SEVERE, "Replay stopped by an unexpected error", e);
      return EXIT_ERROR;
    } finally {
      sink.close();
    }
  }
}
