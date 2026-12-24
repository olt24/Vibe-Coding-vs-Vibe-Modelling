package ftdt.service;

import ftdt.ingest.LiveTwinSync;
import ftdt.ingest.MessageProcessor;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * Timers of the live-twin synchronisation (SRS ING-8, PER-2): flush every 200 ms, snapshots and
 * activity samples every second, and the restore from snapshots at start. The logic is in
 * {@link LiveTwinSync}; all jobs stay idle until the restore has finished. Every job catches and
 * logs all exceptions, so the next execution still takes place.
 */
@jsweet.lang.Erased
@Component
public class LiveTwinSyncService {

  private static final Logger LOG = Logger.getLogger(LiveTwinSyncService.class.getName());

  static final long FLUSH_MILLIS = 200L;
  static final long TICK_MILLIS = 1_000L;
  static final long COUNT_LOG_MILLIS = 10_000L;

  private final LiveTwinSync sync;

  @Autowired
  public LiveTwinSyncService(MessageProcessor processor) {
    this(new LiveTwinSync(processor.state()));
  }

  /** For tests: a service around a given synchronisation. */
  LiveTwinSyncService(LiveTwinSync sync) {
    this.sync = sync;
  }

  public LiveTwinSync sync() {
    return sync;
  }

  /**
   * Restores the twins from the latest snapshots. Runs before the subscriber's listener (which
   * has the default, lowest precedence), so no message is applied to an unrestored state.
   */
  @EventListener(ApplicationReadyEvent.class)
  @Order(Ordered.HIGHEST_PRECEDENCE)
  public void onApplicationReady() {
    try {
      sync.resume();
    } catch (Exception e) {
      LOG.log(Level.SEVERE, "Resuming the live twins failed", e);
    }
  }

  @Scheduled(fixedRate = FLUSH_MILLIS)
  public void flush() {
    try {
      sync.flush();
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Flushing the live twins failed", e);
    }
  }

  @Scheduled(fixedRate = TICK_MILLIS)
  public void snapshots() {
    try {
      sync.snapshotTick();
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Writing snapshots failed", e);
    }
  }

  @Scheduled(fixedRate = TICK_MILLIS)
  public void activity() {
    try {
      sync.activityTick();
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Writing activity samples failed", e);
    }
  }

  /** Logs how much was written, every 10 seconds. */
  @Scheduled(fixedRate = COUNT_LOG_MILLIS, initialDelay = COUNT_LOG_MILLIS)
  public void logCounts() {
    try {
      LOG.info("Live twin sync: attributes written=" + sync.attributesWritten()
          + " snapshots=" + sync.snapshotsWritten() + " samples=" + sync.samplesWritten());
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Logging the sync counts failed", e);
    }
  }
}
