package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.HighBaySnapshot;
import ftdt.MachineState;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import ftdt.sim.RunClock;
import ftdt.sim.RunOutcome;
import ftdt.sim.RunProgress;
import ftdt.sim.RunStore;
import ftdt.sim.SharedRandom;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.logging.Handler;
import java.util.logging.Level;
import java.util.logging.LogRecord;
import java.util.logging.Logger;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The run controller on the generated mock manager, driven by a fake clock and manual ticks; the
 * generated test base class runs {@code _init()} itself.
 */
class RunControllerTest extends FtdtMockTestSetup {

  /** A clock that only moves when the test says so. */
  static final class TestClock implements RunClock {
    private long now = 5_000_000L;

    @Override
    public long nowMillis() {
      return now;
    }

    void advance(long millis) {
      now += millis;
    }
  }

  /** Records what the controller publishes. */
  static final class CapturingSink implements RunStatusSink {
    final List<String> messages = new ArrayList<>();
    final List<RunProgress> progress = new ArrayList<>();
    final List<Long> started = new ArrayList<>();
    final List<Long> ended = new ArrayList<>();

    @Override
    public void setStatusMessage(String message) {
      messages.add(message);
    }

    @Override
    public void runStarted(long runId, long totalSimSeconds) {
      started.add(runId);
    }

    @Override
    public void progress(RunProgress p) {
      progress.add(p);
    }

    @Override
    public void runEnded(long runId) {
      ended.add(runId);
    }
  }

  private final TestClock clock = new TestClock();
  private final List<String> logLines = new ArrayList<>();
  private Handler handler;
  private Logger logger;
  private RunController controller;

  RunControllerTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUp() {
    logger = Logger.getLogger(RunController.class.getName());
    logger.setLevel(Level.INFO);
    handler = new Handler() {
      @Override
      public void publish(LogRecord record) {
        logLines.add(record.getLevel() + " " + record.getMessage());
      }

      @Override
      public void flush() {
      }

      @Override
      public void close() {
      }
    };
    logger.addHandler(handler);
    getBackend().activate();
    controller = new RunController(clock, false, new SingletonRunStatusSink(),
        () -> new SharedRandom(1));
  }

  @AfterEach
  void tearDown() {
    logger.removeHandler(handler);
    if (controller != null) {
      controller.shutdown();
    }
  }

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  private static SimulationService service() {
    return FtdtManager.getSimulationService();
  }

  private static int runCount() {
    return FtdtManager.getSimulationRunList().getIDs().size();
  }

  private static long onlyRunId() {
    return new ArrayList<>(FtdtManager.getSimulationRunList().getIDs()).get(0);
  }

  /** The parameters of AC-3: T = 10 minutes, g = 3, at speed 20. */
  private String startAc3() {
    return controller.start(0, 0, 10, 20, 3.0, ones());
  }

  private boolean logged(String part) {
    for (String line : logLines) {
      if (line.contains(part)) {
        return true;
      }
    }
    return false;
  }

  // --- rejections -----------------------------------------------------------------------------

  @Test
  void aSecondStartIsRejectedWithAMessageAndNoNewRun() {
    assertNull(startAc3());
    long first = onlyRunId();
    String message = controller.start(0, 1, 0, 2, 1.0, ones());
    assertEquals("A run is already active", message);
    assertEquals("A run is already active", service().getStatusMessage());
    assertEquals(1, runCount());
    assertTrue(controller.isActive());
    assertEquals(first, service().getActiveRunId());
    assertTrue(FtdtManager.getSimulationRunSure(first).isRunning());
  }

  @Test
  void parametersOutsideTheRangesAreRejectedWithoutARun() {
    String message = controller.start(0, 24, 0, 2, 1.0, ones());
    assertNotNull(message);
    assertTrue(message.contains("simulationHours"), message);
    assertEquals(message, service().getStatusMessage());
    assertEquals(0, runCount());
    assertFalse(controller.isActive());
    assertFalse(service().isRunActive());
    assertEquals(0L, service().getActiveRunId());
  }

  @Test
  void everyRejectionLeavesTheStateAsItWas() {
    String[] problems = {
        controller.start(0, 0, 0, 2, 1.0, ones()), controller.start(0, 1, 0, 0, 1.0, ones()),
        controller.start(0, 1, 0, 2, 1.25, ones())};
    for (String problem : problems) {
      assertNotNull(problem);
    }
    assertEquals(0, runCount());
    assertFalse(service().isRunActive());
  }

  // --- start ----------------------------------------------------------------------------------

  @Test
  void anAcceptedRunIsStoredAtOnceAndShownActive() {
    assertNull(startAc3());
    SimulationRun run = FtdtManager.getSimulationRunSure(onlyRunId());
    assertTrue(run.isRunning());
    assertEquals(10, run.getParams().getSimulationMinutes());
    assertEquals(20, run.getParams().getSpeedMultiplier());
    assertEquals(6, run.getResultsList().size());
    assertTrue(service().isRunActive());
    assertEquals(run.getGemId(), service().getActiveRunId());
    assertEquals(600L, service().getTotalSimSeconds());
    assertEquals("", service().getStatusMessage());
    assertTrue(logged("Run " + run.getGemId() + " started"));
    assertTrue(logged("speedMultiplier=20"));
  }

  // --- ending ---------------------------------------------------------------------------------

  @Test
  void ac7StoppedAfterFifteenSecondsStoresTheResultsForFiveMinutes() {
    assertNull(startAc3());
    long id = onlyRunId();
    clock.advance(15_000);
    assertTrue(controller.stop());

    assertFalse(service().isRunActive());
    assertEquals(0L, service().getActiveRunId());
    assertEquals(id, service().getLastEndedRunId());
    assertFalse(controller.isActive());
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());
    assertEquals(2, run.getGeneratedPackages());
    assertEquals(4, run.getExpectedPackages());
    assertEquals(20.26, run.getTotalEnergy(), 20.26 * 0.05);
    assertEquals(6, run.getResultsList().size());
    assertEquals(15_000L, run.getDuration());
    assertEquals(5, run.getEnergySeriesList().size());
    assertTrue(logged("Run " + id + " ended (stopped), generated 2 packages"));
  }

  @Test
  void aRunEndsByItselfWhenTIsReached() {
    assertNull(startAc3());
    long id = onlyRunId();
    clock.advance(29_950);
    controller.tick();
    assertTrue(controller.isActive());
    clock.advance(50);
    controller.tick();

    assertFalse(controller.isActive());
    assertEquals(id, service().getLastEndedRunId());
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());
    assertEquals(4, run.getGeneratedPackages());
    assertEquals(4, run.getExpectedPackages());
    assertEquals(10, run.getEnergySeriesList().size());
    assertEquals(30_000L, run.getDuration());
    assertEquals(600L, service().getElapsedSimSeconds());
    assertTrue(logged("ended (completed), generated 4 packages"));
  }

  @Test
  void aRunCanBeStartedAfterTheEndAndGetsAHigherId() {
    assertNull(startAc3());
    long first = onlyRunId();
    clock.advance(40_000);
    controller.tick();
    assertFalse(controller.isActive());

    assertNull(controller.start(0, 0, 5, 20, 5.0, ones()));
    assertTrue(service().getActiveRunId() > first);
    assertEquals(2, runCount());
    assertEquals("", service().getStatusMessage());
    assertEquals(first, service().getLastEndedRunId()); // until the second one ends
  }

  @Test
  void stoppingWhenNoRunIsActiveOnlySetsTheMessage() {
    assertFalse(controller.stop());
    assertEquals("No run is active", service().getStatusMessage());
    assertEquals(0, runCount());
    assertEquals(0L, service().getLastEndedRunId());
    assertFalse(service().isRunActive());
  }

  // --- progress -------------------------------------------------------------------------------

  @Test
  void progressIsPushedAboutEvery250MillisecondsAndAtTheStartAndTheEnd() {
    CapturingSink sink = new CapturingSink();
    RunController capturing = new RunController(clock, false, sink, () -> new SharedRandom(1));
    assertNull(capturing.start(0, 0, 10, 20, 3.0, ones()));
    assertEquals(1, sink.progress.size()); // once at the start
    assertEquals(1, sink.started.size());
    for (int i = 0; i < 20; i++) { // 1000 ms of 50 ms ticks
      clock.advance(50);
      capturing.tick();
    }
    assertEquals(1 + 4, sink.progress.size()); // at 250, 500, 750 and 1000 ms
    assertEquals(20_000L, sink.progress.get(sink.progress.size() - 1).getElapsedSimSeconds() * 1000);
    assertEquals(600L, sink.progress.get(0).getTotalSimSeconds());
    long previous = -1;
    for (RunProgress p : sink.progress) {
      assertTrue(p.getElapsedSimSeconds() >= previous);
      previous = p.getElapsedSimSeconds();
    }
    capturing.stop();
    assertEquals(1 + 4 + 1, sink.progress.size()); // once at the end
    assertEquals(1, sink.ended.size());
    capturing.shutdown();
  }

  @Test
  void theLiveStatisticsAreWrittenToTheSingleton() {
    assertNull(startAc3());
    clock.advance(10_000); // 200 s simulated: two packages, one of them completed
    controller.tick();
    clock.advance(300); // past the next push
    controller.tick();
    assertEquals(206L, service().getElapsedSimSeconds());
    assertEquals(4, service().getExpectedPackages());
    assertEquals(2, service().getGeneratedPackages());
    assertEquals(1, service().getCompletedPackages());
    assertEquals(2, service().getPackagesRed() + service().getPackagesBlue()
        + service().getPackagesWhite());
    assertEquals(173.28, service().getAverageLeadTimeSeconds(), 1e-9);
    assertEquals(0, service().getOverheatingEvents());
  }

  // --- logging --------------------------------------------------------------------------------

  @Test
  void aRunWithOverheatingLogsItsStartTheOverheatingEventsAndItsEnd() {
    assertNull(controller.start(0, 1, 0, 500, 1.5, ones())); // AC-4 parameters
    long id = onlyRunId();
    int guard = 0;
    while (controller.isActive()) {
      clock.advance(50);
      controller.tick();
      assertTrue(++guard < 100_000, "the run does not end");
    }
    assertTrue(logged("Run " + id + " started"));
    int overheating = 0;
    for (String line : logLines) {
      if (line.contains("Run " + id + ": VacuumGripper01 overheated at simulated")) {
        overheating++;
      }
    }
    assertEquals(2, overheating, logLines.toString());
    assertTrue(logged("Run " + id + " ended (completed), generated 36 packages"));
    assertEquals(2, service().getOverheatingEvents());
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertEquals(36, run.getGeneratedPackages());
    assertEquals(40, run.getExpectedPackages());
    assertEquals(2, run.getResultsList().get(3).getOverheatingCounter());
  }

  @Test
  void aFailureWhileStoringTheResultsIsLoggedAndTheRunIsStillEnded() {
    assertNull(startAc3());
    long id = onlyRunId();
    // somebody else finishes the run first, so that storing the results fails
    RunStore.finishRun(id, emptyOutcome(), LocalDateTime.now(), 1L);
    clock.advance(15_000);
    assertTrue(controller.stop());
    assertFalse(controller.isActive());
    assertFalse(service().isRunActive());
    assertEquals(id, service().getLastEndedRunId());
    assertTrue(logged("WARNING The results of run " + id + " could not be stored"));
  }

  private static RunOutcome emptyOutcome() {
    List<ftdt.sim.MachineOutcome> machines = new ArrayList<>();
    for (String name : ftdt.ingest.MachineCatalog.machineNames()) {
      machines.add(new ftdt.sim.MachineOutcome(name, 0, 0, 0));
    }
    return new RunOutcome(1, 0, 0, 0.0, 1, 1.0, new ArrayList<Integer>(), 0.0,
        new ArrayList<Double>(), machines);
  }

  // --- shutdown and the live twins ------------------------------------------------------------

  @Test
  void shuttingDownStopsAndStoresAnActiveRun() {
    assertNull(startAc3());
    long id = onlyRunId();
    clock.advance(15_000);
    controller.shutdown();
    assertFalse(controller.isActive());
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());
    assertEquals(2, run.getGeneratedPackages());
    assertTrue(logged("ended (stopped)"));
  }

  @Test
  void aRunDoesNotChangeTheLiveTwinsTheSnapshotsOrTheSamples() {
    LocalDateTime stamp = LocalDateTime.of(2026, 5, 12, 12, 0, 0);
    FtdtManager.sortingLineTwinBuilder().machineName("SortingLine01").state(MachineState.RUNNING)
        .timestamp(stamp).build().get();
    FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper02")
        .state(MachineState.IDLE).timestamp(stamp).build().get();
    FtdtManager.conveyorBeltTwinBuilder().machineName("ConveyorBelt01")
        .state(MachineState.IDLE).timestamp(stamp).build().get();
    FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper01")
        .state(MachineState.IDLE).timestamp(stamp).build().get();
    FtdtManager.multiProcessingTwinBuilder().machineName("MultiProcessing01")
        .state(MachineState.IDLE).timestamp(stamp).build().get();
    FtdtManager.highBayTwinBuilder().machineName("HighBay01").state(MachineState.IDLE)
        .timestamp(stamp).build().get();
    HighBaySnapshot snapshot = FtdtManager.highBaySnapshotBuilder().machineName("HighBay01")
        .state(MachineState.IDLE).timestamp(stamp).build().get();
    FtdtManager.activitySampleBuilder().machineName("HighBay01").timestamp(stamp).running(false)
        .build().get();
    String before = liveFingerprint();

    assertNull(controller.start(0, 1, 0, 500, 1.5, ones()));
    int guard = 0;
    while (controller.isActive()) {
      clock.advance(50);
      controller.tick();
      assertTrue(++guard < 100_000);
    }
    assertEquals(before, liveFingerprint());
    assertEquals(stamp, snapshot.getTimestamp());
  }

  private static String liveFingerprint() {
    StringBuilder text = new StringBuilder();
    text.append(FtdtManager.getSortingLineTwinList().getIDs()).append(FtdtManager.getVacuumGripperTwinList().getIDs())
        .append(FtdtManager.getConveyorBeltTwinList().getIDs())
        .append(FtdtManager.getMultiProcessingTwinList().getIDs())
        .append(FtdtManager.getHighBayTwinList().getIDs())
        .append(FtdtManager.getHighBaySnapshotList().getIDs())
        .append(FtdtManager.getSortingLineSnapshotList().getIDs())
        .append(FtdtManager.getActivitySampleList().getIDs());
    for (Long id : FtdtManager.getVacuumGripperTwinList().getIDs()) {
      text.append(FtdtManager.getVacuumGripperTwinSure(id).getState())
          .append(FtdtManager.getVacuumGripperTwinSure(id).getTimestamp())
          .append(FtdtManager.getVacuumGripperTwinSure(id).getRotation());
    }
    for (Long id : FtdtManager.getSortingLineTwinList().getIDs()) {
      text.append(FtdtManager.getSortingLineTwinSure(id).getState())
          .append(FtdtManager.getSortingLineTwinSure(id).getTimestamp());
    }
    for (Long id : FtdtManager.getHighBayTwinList().getIDs()) {
      text.append(FtdtManager.getHighBayTwinSure(id).getState())
          .append(FtdtManager.getHighBayTwinSure(id).getHeight());
    }
    return text.toString();
  }
}
