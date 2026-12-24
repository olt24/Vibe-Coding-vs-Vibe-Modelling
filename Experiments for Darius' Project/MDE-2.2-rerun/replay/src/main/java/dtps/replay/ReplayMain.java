package dtps.replay;

import java.io.IOException;
import java.util.List;

/** Replays a recording of the production line to an MQTT broker. */
public final class ReplayMain {

  private ReplayMain() {
  }

  public static void main(String[] args) throws InterruptedException {
    ReplayConfig config;
    List<Message> messages;
    try {
      config = ReplayConfig.from(System.getenv());
      messages = Recording.read(config.file());
    } catch (IllegalArgumentException | IOException e) {
      log("Cannot start: " + e);
      System.exit(1);
      return;
    }
    log("Read " + messages.size() + " messages from " + config.file()
        + (config.loop() ? ", repeating endlessly" : ", publishing one pass"));
    try (HiveMqSink sink = new HiveMqSink(config.host(), config.port(), ReplayMain::log)) {
      sink.connect();
      int published = new Replayer(messages, sink, Clock.SYSTEM, ReplayMain::log).run(config.loop());
      log("Done: published " + published + " messages");
    }
    System.exit(0);
  }

  private static void log(String line) {
    System.out.println(line);
    System.out.flush();
  }
}
