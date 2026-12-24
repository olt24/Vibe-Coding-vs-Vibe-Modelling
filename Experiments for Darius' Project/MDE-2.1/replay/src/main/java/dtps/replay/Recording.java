package dtps.replay;

import java.util.List;

/**
 * @param messages         the messages in recorded order, at least one
 * @param repeatDelayNanos the wait before a further pass: the "seconds since the previous
 *                         message" of the first line
 */
record Recording(List<RecordedMessage> messages, long repeatDelayNanos) {

  /** Recorded time from the first to the last message. */
  long spanNanos() {
    return messages.get(messages.size() - 1).offsetNanos();
  }
}
