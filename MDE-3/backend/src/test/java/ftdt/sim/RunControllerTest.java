package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.logging.Handler;
import java.util.logging.Level;
import java.util.logging.LogRecord;
import java.util.logging.Logger;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** Run control with a fake clock and a recording sink (SRS SIM-3 to SIM-6, MAI-1). */
class RunControllerTest extends FtdtMockTestSetup {

  static final class FakeClock implements Clock {
    long now = 1_000_000L;

    @Override
    public long nowMs() {
      return now;
    }

    void advance(long ms) {
      now += ms;
    }
  }

  static final class RecordingSink implements RunStatusSink {
    final List<RunStatus> published = new ArrayList<>();
    int invalidations;

    @Override
    public void publish(RunStatus status) {
      published.add(status);
    }

    @Override
    public void invalidate() {
      invalidations++;
    }

    RunStatus last() {
      return published.get(published.size() - 1);
    }
  }

  static final class LogCapture extends Handler {
    final List<String> lines = new ArrayList<>();

    @Override
    public void publish(LogRecord record) {
      lines.add(record.getMessage());
    }

    @Override
    public void flush() {
    }

    @Override
    public void close() {
    }

    boolean contains(String part) {
      for (String l : lines) {
        if (l.contains(part)) {
          return true;
        }
      }
      return false;
    }
  }

  private final FakeClock clock = new FakeClock();
  private final RecordingSink sink = new RecordingSink();
  private final LogCapture log = new LogCapture();
  private RunController controller;

  RunControllerTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUpController() {
    controller = new RunController(clock, sink);
    Logger.getLogger(RunController.class.getName()).addHandler(log);
    Logger.getLogger(RunController.class.getName()).setLevel(Level.ALL);
  }

  @AfterEach
  void removeHandler() {
    Logger.getLogger(RunController.class.getName()).removeHandler(log);
  }

  static List<Double> ones() {
    return Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  static RunParameters params(int minutes, int speed, double g) {
    return new RunParameters(0, minutes / 60, minutes % 60, speed, g, ones());
  }

  private int runCount() {
    return FtdtManager.getSimulationRunList().size();
  }

  /** Steps the fake clock in 50 ms ticks until the run ends (or the limit is hit). */
  private void runToEnd(long limitMs) {
    long spent = 0;
    while (controller.isActive() && spent < limitMs) {
      clock.advance(50);
      spent += 50;
      controller.tick();
    }
  }

  // ----------------------------------------------------------------- rejection

  @Test
  void invalidParametersAreRejectedWithoutAnyChange() {
    getBackend().activate();
    RunParameters[] bad = {
        params(30, 501, 1.0), params(30, 2, 5.5), params(0, 2, 1.0), params(30, 2, 1.25),
        new RunParameters(0, 2, 30, 2, 1.0, Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 2.1))};
    for (RunParameters p : bad) {
      assertFalse(controller.start(p));
      assertEquals(0, runCount(), "no run is stored");
      assertFalse(controller.isActive());
      assertFalse(controller.status().runActive);
      assertEquals(0, controller.status().activeRunId);
      assertFalse(controller.status().statusMessage.isEmpty(), "the reason is shown");
    }
  }

  @Test
  void aSecondStartIsRejectedAndTheActiveRunContinues() {
    getBackend().activate();
    assertTrue(controller.start(params(10, 20, 3.0)));
    long id = controller.status().activeRunId;
    assertFalse(controller.start(params(10, 20, 3.0)));
    assertEquals(1, runCount(), "no new run");
    assertTrue(controller.isActive());
    assertEquals(id, controller.status().activeRunId);
    assertTrue(controller.status().statusMessage.contains("already"));
    clock.advance(5_000);
    controller.tick();
    assertEquals(100, controller.status().elapsedSimSeconds, "the run kept advancing");
  }

  // ----------------------------------------------------------------- start

  @Test
  void aStartStoresTheRunAtOnceAndSetsItActive() {
    getBackend().activate();
    assertTrue(controller.start(new RunParameters(0, 1, 30, 20, 2.5,
        Arrays.asList(0.5, 1.2, 1.4, 1.6, 1.8, 2.0))));
    assertEquals(1, runCount());
    SimulationRun run = FtdtManager.getSimulationRunList().get(0);
    assertTrue(run.isRunning());
    assertEquals(Optional.empty(), run.getTimeEnded());
    assertEquals(2.5, run.getParams().getPackageGenerationInterval());
    assertEquals(30, run.getParams().getSimulationMinutes());
    assertEquals(20, run.getParams().getSpeedMultiplier());
    assertEquals(6, run.getResultsList().size());
    RunStatus s = controller.status();
    assertTrue(s.runActive);
    assertEquals(run.getGemId(), s.activeRunId);
    assertEquals("", s.statusMessage);
    assertEquals(90 * 60, s.totalSimSeconds);
    assertEquals(36, s.expectedPackages, "ceil(90 / 2.5)");
    assertEquals(1, s.generatedPackages, "package 0 exists at time 0");
    assertTrue(sink.last().runActive);
  }

  // ----------------------------------------------------------------- pacing

  @Test
  void pacingArithmetic() {
    assertEquals(0, RunController.pacedTargetMs(0, 20, 600_000));
    assertEquals(300_000, RunController.pacedTargetMs(15_000, 20, 600_000));
    assertEquals(600_000, RunController.pacedTargetMs(1_000_000, 20, 600_000), "capped at T");
    assertEquals(0, RunController.pacedTargetMs(-5, 20, 600_000), "never negative");
    assertEquals(25_000, RunController.pacedTargetMs(50, 500, 600_000), "one 50 ms tick at 500");
  }

  @Test
  void theRunAdvancesAtSpeedTimesRealTime() {
    getBackend().activate();
    controller.start(params(10, 20, 3.0));
    clock.advance(15_000);
    controller.tick();
    assertEquals(300, controller.status().elapsedSimSeconds);
    clock.advance(5_000);
    controller.tick();
    assertEquals(400, controller.status().elapsedSimSeconds);
  }

  @Test
  void progressIsReportedAtMostEvery250MsAndNeverExceedsTheTotal() {
    getBackend().activate();
    controller.start(params(10, 20, 3.0));
    int afterStart = sink.published.size();
    long lastElapsed = 0;
    for (int i = 0; i < 20; i++) { // 1 s of real time in 50 ms ticks
      clock.advance(50);
      controller.tick();
      assertTrue(controller.status().elapsedSimSeconds <= controller.status().totalSimSeconds);
      assertTrue(controller.status().elapsedSimSeconds >= lastElapsed);
      lastElapsed = controller.status().elapsedSimSeconds;
    }
    int updates = sink.published.size() - afterStart;
    assertEquals(4, updates, "one update per 250 ms: at 250, 500, 750 and 1000 ms");
    assertEquals(20, sink.last().elapsedSimSeconds, "1 s real at s = 20 is 20 s simulated");
  }

  // ----------------------------------------------------------------- end and stop

  @Test
  void aRunEndsWhenTheSimulatedTimeReachesT() {
    getBackend().activate();
    controller.start(params(5, 500, 5.0));
    long id = controller.status().activeRunId;
    runToEnd(10_000);
    assertFalse(controller.isActive());
    RunStatus s = controller.status();
    assertFalse(s.runActive);
    assertEquals(0, s.activeRunId);
    assertEquals(id, s.lastEndedRunId);
    assertEquals(300, s.elapsedSimSeconds);
    assertEquals(1, s.generatedPackages);
    assertEquals(1, s.completedPackages);
    assertEquals(173.28, s.averageLeadTimeSeconds, 1e-9);
    SimulationRun run = FtdtManager.simulationRunOpt(id).get();
    assertFalse(run.isRunning());
    assertTrue(run.getTimeEnded().isPresent());
    assertEquals(1, run.getGeneratedPackages());
    assertEquals(1, run.getExpectedPackages());
    assertEquals(600L, run.getDuration(), "300 s simulated at s = 500 take 600 ms real");
    assertEquals(Arrays.asList(1), run.getPackagesPerHourList());
    assertEquals(5, run.getEnergySeriesList().size(), "one entry per simulated minute");
  }

  @Test
  void stoppingStoresTheResultsForTheElapsedTimeAndKeepsTheConfiguredDuration() {
    getBackend().activate();
    controller.start(params(10, 20, 3.0));
    long id = controller.status().activeRunId;
    clock.advance(6_000); // 120 s simulated
    controller.stop();
    assertFalse(controller.isActive());
    assertEquals(id, controller.status().lastEndedRunId);
    SimulationRun run = FtdtManager.simulationRunOpt(id).get();
    assertFalse(run.isRunning());
    assertEquals(4, run.getExpectedPackages(), "based on T = 10 min, not on the stop time");
    assertEquals(1, run.getGeneratedPackages());
    assertEquals(6_000L, run.getDuration());
    assertEquals(2, run.getEnergySeriesList().size(), "1 full minute and a partial one");
    assertEquals(10 * 60, controller.status().totalSimSeconds);
  }

  @Test
  void stoppingWithoutAnActiveRunChangesNothing() {
    getBackend().activate();
    controller.stop();
    assertTrue(sink.published.isEmpty());
    assertEquals(0, runCount());
    controller.start(params(5, 500, 5.0));
    runToEnd(10_000);
    int published = sink.published.size();
    controller.stop();
    assertEquals(published, sink.published.size());
    assertEquals(1, runCount());
  }

  @Test
  void aNewRunCanStartAfterTheLastEnded() {
    getBackend().activate();
    controller.start(params(5, 500, 5.0));
    runToEnd(10_000);
    long first = controller.status().lastEndedRunId;
    assertTrue(controller.start(params(5, 500, 5.0)));
    long second = controller.status().activeRunId;
    assertTrue(second > first);
    assertEquals(first, controller.status().lastEndedRunId, "kept until the next run ends");
    assertEquals(0, controller.status().elapsedSimSeconds, "a new run starts at 0");
    assertEquals(2, runCount());
  }

  // ----------------------------------------------------------------- reset (restart)

  @Test
  void aResetShowsNoActiveRunButKeepsTheStoredRun() {
    getBackend().activate();
    controller.start(params(10, 20, 3.0));
    long id = controller.status().activeRunId;
    RunController fresh = new RunController(clock, sink); // the backend after a restart
    fresh.reset();
    assertFalse(fresh.status().runActive);
    assertEquals(0, fresh.status().activeRunId);
    assertTrue(sink.invalidations >= 1, "every attribute is written again");
    assertFalse(sink.last().runActive);
    assertTrue(FtdtManager.simulationRunOpt(id).isPresent(), "the run is never deleted");
    assertTrue(fresh.start(params(5, 500, 5.0)), "and a new run can start");
  }

  // ----------------------------------------------------------------- logging (MAI-1)

  @Test
  void startEndAndOverheatingEventsAreLogged() {
    getBackend().activate();
    controller.start(params(60, 500, 1.5));
    long id = controller.status().activeRunId;
    assertTrue(log.contains("Run " + id + " started"), log.lines.toString());
    runToEnd(60_000);
    assertTrue(log.contains("Run " + id + " ended (completed)"), log.lines.toString());
    int overheating = 0;
    for (String line : log.lines) {
      if (line.startsWith("Run " + id + " overheating: VacuumGripper01 at simulated")) {
        overheating++;
      }
    }
    assertEquals(2, overheating, "AC-4: two overheating events, both at VacuumGripper01");
    assertEquals(2, controller.status().overheatingEvents);
    assertTrue(log.contains("packages generated"));
  }

  @Test
  void aStoppedRunIsLoggedAsStopped() {
    getBackend().activate();
    controller.start(params(10, 20, 3.0));
    long id = controller.status().activeRunId;
    clock.advance(1_000);
    controller.stop();
    assertTrue(log.contains("Run " + id + " ended (stopped)"));
  }

  @Test
  void aRejectedStartIsLogged() {
    getBackend().activate();
    controller.start(params(30, 501, 1.0));
    assertTrue(log.contains("rejected"));
  }

  @Test
  void aFailureToStoreTheNewRunIsReportedAndNothingStarts() {
    RunPersistence failing = new RunPersistence() {
      @Override
      public long create(RunParameters parameters, java.time.LocalDateTime start) {
        throw new IllegalStateException("database down");
      }

      @Override
      public void finish(long runId, RunResultValues results, java.time.LocalDateTime end,
          long realDurationMs) {
        throw new AssertionError("nothing to finish");
      }
    };
    RunController c = new RunController(clock, sink, failing);
    assertFalse(c.start(params(30, 5, 1.0)));
    assertFalse(c.isActive());
    assertFalse(c.status().runActive);
    assertEquals(0, c.status().activeRunId);
    assertTrue(c.status().statusMessage.contains("could not be stored"));
    assertTrue(log.contains("rejected"));
    c.tick(); // nothing to advance
    assertFalse(c.isActive());
  }

  @Test
  void aFailureToStoreTheResultsStillEndsTheRunForTheUi() {
    final int[] finishCalls = {0};
    RunPersistence failingFinish = new RunPersistence() {
      @Override
      public long create(RunParameters parameters, java.time.LocalDateTime start) {
        return 42;
      }

      @Override
      public void finish(long runId, RunResultValues results, java.time.LocalDateTime end,
          long realDurationMs) {
        finishCalls[0]++;
        throw new IllegalStateException("database down");
      }
    };
    RunController c = new RunController(clock, sink, failingFinish);
    assertTrue(c.start(params(5, 500, 5.0)));
    assertEquals(42, c.status().activeRunId);
    while (c.isActive()) {
      clock.advance(50);
      c.tick();
    }
    assertEquals(1, finishCalls[0]);
    assertFalse(c.status().runActive, "the UI is never stuck on an active run");
    assertEquals(42, c.status().lastEndedRunId);
    assertTrue(log.contains("Storing the results of run 42 failed"));
    assertTrue(c.start(params(5, 500, 5.0)), "a new run can start afterwards");
  }
}
