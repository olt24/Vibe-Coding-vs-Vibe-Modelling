package ftdt.replay;

import java.util.List;
import java.util.logging.Logger;

/**
 * Sends a recording with its recorded spacing. Every message has an absolute due time, so delays do
 * not add up. The gap of the first line precedes the recording and is not waited; between two passes
 * no time is waited.
 */
public final class Replayer {

  private static final Logger LOG = Logger.getLogger(Replayer.class.getName());

  private final ReplayClock clock;
  private final MessageSink sink;

  public Replayer(ReplayClock clock, MessageSink sink) {
    this.clock = clock;
    this.sink = sink;
  }

  public void replay(List<RecordedMessage> messages, int repetitions) throws InterruptedException {
    long due = clock.nanoTime();
    for (int pass = 1; pass <= repetitions; pass++) {
      LOG.info("Starting pass " + pass + " of " + repetitions);
      boolean first = true;
      for (RecordedMessage message : messages) {
        if (!first) {
          due += message.gapNanos();
        }
        first = false;
        clock.sleepUntil(due);
        if (sink.publish(message)) {
          due = clock.nanoTime();
        }
      }
    }
  }
}
