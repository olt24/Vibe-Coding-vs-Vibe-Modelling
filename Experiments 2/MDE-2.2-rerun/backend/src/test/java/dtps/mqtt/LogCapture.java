/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import java.util.ArrayList;
import java.util.List;
import java.util.logging.Handler;
import java.util.logging.Level;
import java.util.logging.LogRecord;
import java.util.logging.Logger;

/** Collects what a class logs while the capture is open. */
final class LogCapture extends Handler implements AutoCloseable {

  /** One log record with the time it was written. */
  record Entry(Level level, String message, long nanos) {
  }

  private final Logger logger;
  private final Level previous;
  private final List<Entry> entries = new ArrayList<>();

  LogCapture(Class<?> source) {
    logger = Logger.getLogger(source.getName());
    previous = logger.getLevel();
    logger.setLevel(Level.ALL);
    logger.addHandler(this);
  }

  synchronized List<Entry> entries() {
    return new ArrayList<>(entries);
  }

  List<Entry> containing(String text) {
    return entries().stream().filter(entry -> entry.message().contains(text)).toList();
  }

  @Override
  public synchronized void publish(LogRecord record) {
    entries.add(new Entry(record.getLevel(), record.getMessage(), System.nanoTime()));
  }

  @Override
  public void flush() {
  }

  @Override
  public void close() {
    logger.removeHandler(this);
    logger.setLevel(previous);
  }
}
