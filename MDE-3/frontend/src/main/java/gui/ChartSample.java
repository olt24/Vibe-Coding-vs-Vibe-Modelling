package gui;

import java.time.LocalDateTime;

/**
 * One point of an activity chart, independent of where it comes from: the live activity samples
 * and the simulated samples are different domain classes, and the chart code reads both through
 * this neutral class. Plain and immutable.
 */
public final class ChartSample {

  private final long id;
  private final LocalDateTime timestamp;
  private final boolean running;

  public ChartSample(long id, LocalDateTime timestamp, boolean running) {
    this.id = id;
    this.timestamp = timestamp;
    this.running = running;
  }

  /** The id of the sample object; ids grow with creation, so they order the samples. */
  public long id() {
    return id;
  }

  public LocalDateTime timestamp() {
    return timestamp;
  }

  /** Whether the machine was RUNNING when the sample was written. */
  public boolean running() {
    return running;
  }
}
