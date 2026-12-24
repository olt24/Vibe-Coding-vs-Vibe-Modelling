package dtps.replay;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.IOException;

/** Stands in for the physical line by publishing the recording to the local broker. */
public final class ReplayMain {

  private static final Logger LOG = LoggerFactory.getLogger(ReplayMain.class);

  private ReplayMain() {
  }

  public static void main(String[] args) throws IOException, InterruptedException {
    ReplayConfig config = ReplayConfig.from(System.getenv());
    Recording recording = RecordingReader.read(config.file());
    LOG.info("Replaying {} messages from {} to {}, loop: {}",
        recording.messages().size(), config.file(), config.broker(), config.loop());
    new Replayer(recording, new MqttPublisher(config.broker()), Ticker.system(), config.loop()).run();
  }
}
