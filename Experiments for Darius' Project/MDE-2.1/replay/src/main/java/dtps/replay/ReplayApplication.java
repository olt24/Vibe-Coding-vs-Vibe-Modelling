package dtps.replay;

import java.io.IOException;
import java.time.LocalTime;
import java.time.temporal.ChronoUnit;
import java.util.function.Consumer;

/** Replays the recording of the production line to an MQTT broker. */
public final class ReplayApplication {

  private ReplayApplication() {
  }

  public static void main(String[] args) throws InterruptedException {
    Consumer<String> log = line -> {
      System.out.println(LocalTime.now().truncatedTo(ChronoUnit.MILLIS) + " " + line);
      System.out.flush();
    };

    // everything is checked and parsed before the first message is published
    Settings settings;
    Recording recording;
    try {
      settings = Settings.from(System.getenv());
      recording = RecordingParser.parse(settings.file());
    } catch (IllegalArgumentException e) {
      log.accept("Error: " + e.getMessage());
      System.exit(1);
      return;
    } catch (IOException e) {
      log.accept("Error: cannot read the recording: " + e);
      System.exit(1);
      return;
    }

    log.accept("Read " + recording.messages().size() + " messages from " + settings.file()
        + "; broker " + settings.host() + ":" + settings.port()
        + (settings.loop() ? "; repeating endlessly" : "; one pass"));

    var publisher = new HiveMqPublisher(settings.host(), settings.port());
    long published = new Replayer(recording, publisher, Clock.system(), log).run(settings.loop());

    log.accept("Replay finished: published " + published + " messages");
  }
}
