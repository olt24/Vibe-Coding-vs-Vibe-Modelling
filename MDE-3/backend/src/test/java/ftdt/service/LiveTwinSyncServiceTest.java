package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.HighBayTwin;
import ftdt.ingest.LiveTwinInitializer;
import ftdt.ingest.MessageProcessor;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.lang.reflect.Method;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.scheduling.annotation.Scheduled;
import umlp.test_rte.ClientSetup;

/** The timers of the synchronisation: schedule values and the real 300 ms latency. */
class LiveTwinSyncServiceTest extends FtdtMockTestSetup {

  private static final String UP =
      "PLC/Island 1/HighBay/HighBay01/measurements/output/highbayActUp";

  LiveTwinSyncServiceTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void schedulesAreAsSpecified() throws Exception {
    assertEquals(200L, rate("flush"));
    assertEquals(1000L, rate("snapshots"));
    assertEquals(1000L, rate("activity"));
    assertEquals(10_000L, rate("logCounts"));
  }

  private static long rate(String method) throws Exception {
    Method m = LiveTwinSyncService.class.getMethod(method);
    return m.getAnnotation(Scheduled.class).fixedRate();
  }

  /** A synchronisation whose every job fails. */
  private static final class FailingSync extends ftdt.ingest.LiveTwinSync {
    int calls;

    FailingSync() {
      super(new ftdt.ingest.TwinState());
    }

    @Override
    public synchronized int flush() {
      calls++;
      throw new IllegalStateException("flush failed");
    }

    @Override
    public synchronized int snapshotTick() {
      calls++;
      throw new IllegalStateException("snapshot failed");
    }

    @Override
    public synchronized int activityTick() {
      calls++;
      throw new IllegalStateException("activity failed");
    }

    @Override
    public synchronized void resume() {
      calls++;
      throw new IllegalStateException("resume failed");
    }
  }

  @Test
  void aFailingJobIsLoggedAndRunsAgain() {
    FailingSync failing = new FailingSync();
    LiveTwinSyncService service = new LiveTwinSyncService(failing);
    java.util.List<String> warnings = new java.util.ArrayList<>();
    java.util.logging.Logger logger =
        java.util.logging.Logger.getLogger(LiveTwinSyncService.class.getName());
    java.util.logging.Handler h = new java.util.logging.Handler() {
      @Override
      public void publish(java.util.logging.LogRecord r) {
        if (r.getLevel().intValue() >= java.util.logging.Level.WARNING.intValue()) {
          warnings.add(r.getMessage());
        }
      }

      @Override
      public void flush() {
      }

      @Override
      public void close() {
      }
    };
    logger.addHandler(h);
    try {
      for (int round = 0; round < 2; round++) {
        service.flush();
        service.snapshots();
        service.activity();
      }
      service.onApplicationReady();
    } finally {
      logger.removeHandler(h);
    }
    // no exception reached the caller, every execution was attempted and every failure logged
    assertEquals(7, failing.calls);
    assertEquals(7, warnings.size(), warnings.toString());
  }

  @Test
  void aMessageShowsOnTheTwinWithin300Milliseconds() throws Exception {
    getBackend().activate();
    LiveTwinInitializer.ensureTwins();
    try (AnnotationConfigApplicationContext ctx =
        new AnnotationConfigApplicationContext(IngestConfig.class, LiveTwinSyncService.class)) {
      MessageProcessor processor = ctx.getBean(MessageProcessor.class);
      LiveTwinSyncService service = ctx.getBean(LiveTwinSyncService.class);
      service.onApplicationReady();
      assertTrue(service.sync().isResumed());

      HighBayTwin twin = FtdtManager.getHighBayTwinList().get(0);
      long worst = 0;
      boolean value = false;
      for (int i = 0; i < 12; i++) {
        value = !value;
        long start = System.nanoTime();
        processor.process(UP, "{\"value\": " + value + "}", LocalDateTime.now());
        while (twin.isCantileverUp() != value) {
          if (System.nanoTime() - start > 2_000_000_000L) {
            throw new AssertionError("the twin did not change within 2 s");
          }
          Thread.sleep(1);
        }
        long millis = (System.nanoTime() - start) / 1_000_000L;
        worst = Math.max(worst, millis);
        Thread.sleep(37); // vary the phase against the 200 ms timer
      }
      System.out.println("Worst message-to-twin latency: " + worst + " ms");
      assertTrue(worst <= 300, "worst latency " + worst + " ms");
    }
  }
}
