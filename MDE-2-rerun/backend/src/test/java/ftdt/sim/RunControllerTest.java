package ftdt.sim;

import ftdt.FtdtManager;
import ftdt.FtdtServerApplication;
import ftdt.MachineData;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.logging.Handler;
import java.util.logging.LogRecord;
import java.util.logging.Logger;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Runs driven with a clock that only moves when the test says so. */
class RunControllerTest extends FtdtSQLDBTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 12, 11, 59, 13);
  private static final List<Double> NORMAL = Collections.nCopies(6, 1.0);

  /** Real time as the controller sees it. */
  private long realMs;
  private final RunController controller =
      new RunController(() -> realMs * 1_000_000, () -> START.plusNanos(realMs * 1_000_000), new SharedRandom(7));

  private final List<String> log = new ArrayList<>();
  private final Handler capture = new Handler() {
    @Override
    public void publish(LogRecord record) {
      log.add(record.getMessage());
    }

    @Override
    public void flush() {
    }

    @Override
    public void close() {
    }
  };

  RunControllerTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void listen() {
    Logger.getLogger(RunController.class.getName()).addHandler(capture);
    RunController.use(controller);
  }

  @AfterEach
  void restore() {
    Logger.getLogger(RunController.class.getName()).removeHandler(capture);
    RunController.use(null);
  }

  private static RunParameters parameters(int minutes, int speed, double interval) {
    return new RunParameters(0, minutes / 60, minutes % 60, speed, interval, NORMAL);
  }

  private static SimulationService service() {
    return FtdtManager.getSimulationService();
  }

  private static int storedRuns() {
    return FtdtManager.getSimulationRunList().size();
  }

  private static SimulationRun run(long id) {
    return FtdtManager.getSimulationRunSure(id);
  }

  /** Lets real time pass, ticking as the runner does. */
  private void pass(long millis) {
    for (long step = 0; step < millis; step += 50) {
      realMs += Math.min(50, millis - step);
      controller.tick();
    }
  }

  /** Ticks until the run is over; fails if it takes more than twice the expected real time. */
  private void runToTheEnd(int minutes, int speed) {
    long limit = realMs + 2 * minutes * 60_000L / speed + 1000;
    while (service().isRunActive()) {
      assertTrue(realMs < limit, "the run did not end");
      pass(50);
    }
  }

  @Test
  void rejectsParametersOutsideTheRangesWithoutStartingAnything() {
    getBackend().activate();
    List<Object[]> bad = List.of(
        new Object[] {new RunParameters(366, 0, 0, 2, 1.0, NORMAL), "simulationDays"},
        new Object[] {new RunParameters(-1, 2, 0, 2, 1.0, NORMAL), "simulationDays"},
        new Object[] {new RunParameters(0, 24, 0, 2, 1.0, NORMAL), "simulationHours"},
        new Object[] {new RunParameters(0, 1, 60, 2, 1.0, NORMAL), "simulationMinutes"},
        new Object[] {new RunParameters(0, 0, 0, 2, 1.0, NORMAL), "duration"},
        new Object[] {new RunParameters(365, 0, 1, 2, 1.0, NORMAL), "duration"},
        new Object[] {new RunParameters(0, 1, 0, 0, 1.0, NORMAL), "speedMultiplier"},
        new Object[] {new RunParameters(0, 1, 0, 501, 1.0, NORMAL), "speedMultiplier"},
        new Object[] {new RunParameters(0, 1, 0, 2, 0.9, NORMAL), "packageGenerationInterval"},
        new Object[] {new RunParameters(0, 1, 0, 2, 5.1, NORMAL), "packageGenerationInterval"},
        new Object[] {new RunParameters(0, 1, 0, 2, 1.25, NORMAL), "packageGenerationInterval"},
        new Object[] {new RunParameters(0, 1, 0, 2, Double.NaN, NORMAL), "packageGenerationInterval"},
        new Object[] {new RunParameters(0, 1, 0, 2, 1.0, List.of(1.0, 0.4, 1.0, 1.0, 1.0, 1.0)), "VacuumGripper02"},
        new Object[] {new RunParameters(0, 1, 0, 2, 1.0, List.of(1.0, 1.0, 1.0, 1.0, 1.0, 2.1)), "HighBay01"},
        new Object[] {new RunParameters(0, 1, 0, 2, 1.0, List.of(1.55, 1.0, 1.0, 1.0, 1.0, 1.0)), "SortingLine01"},
        new Object[] {new RunParameters(0, 1, 0, 2, 1.0, List.of(1.0)), "machinePowerMultipliers"});

    for (Object[] request : bad) {
      controller.start((RunParameters) request[0]);

      assertTrue(service().getStatusMessage().contains((String) request[1]),
          request[1] + " not named: " + service().getStatusMessage());
      assertFalse(service().isRunActive());
    }
    assertEquals(0, storedRuns());
  }

  @Test
  void acceptsValuesAtTheLimits() {
    getBackend().activate();
    for (RunParameters limit : List.of(
        new RunParameters(0, 0, 1, 1, 1.0, Collections.nCopies(6, 0.5)),
        new RunParameters(365, 0, 0, 500, 5.0, Collections.nCopies(6, 2.0)))) {
      controller.start(limit);
      assertTrue(service().isRunActive(), service().getStatusMessage());
      assertEquals("", service().getStatusMessage());
      controller.stop();
      assertFalse(service().isRunActive());
    }
    assertEquals(2, storedRuns());
  }

  @Test
  void aStartedRunIsStoredAtOnceAndAnnounced() {
    getBackend().activate();
    controller.start(new RunParameters(0, 2, 30, 20, 1.0 + 1e-12, List.of(1.1, 1.2, 1.3, 1.4, 1.5, 1.6)));

    long id = service().getActiveRunId();
    assertTrue(service().isRunActive());
    assertEquals(9000, service().getTotalSimSeconds());
    assertEquals(0, service().getElapsedSimSeconds());
    assertEquals(150, service().getExpectedPackages());
    assertEquals(1, service().getGeneratedPackages());
    SimulationRun stored = run(id);
    assertTrue(stored.isRunning());
    assertEquals(START, stored.getTimeCreated());
    assertEquals(20, stored.getParams().getSpeedMultiplier());
    assertEquals(1.0, stored.getParams().getPackageGenerationInterval());
    assertEquals(List.of(1.1, 1.2, 1.3, 1.4, 1.5, 1.6),
        new ArrayList<>(stored.getParams().getMachinePowerMultipliersList()));
  }

  @Test
  void rejectsASecondStartAndKeepsTheActiveRun() {
    getBackend().activate();
    controller.start(parameters(60, 10, 1.5));
    long id = service().getActiveRunId();
    pass(1000);

    controller.start(parameters(10, 1, 3.0));

    assertEquals(RunController.ALREADY_ACTIVE, service().getStatusMessage());
    assertEquals(1, storedRuns());
    assertEquals(id, service().getActiveRunId());
    pass(1000);
    assertEquals(20, service().getElapsedSimSeconds());
    assertEquals(3600, service().getTotalSimSeconds());
  }

  @Test
  void simulatedTimeAdvancesAtTheSpeedAndProgressIsPublished() {
    getBackend().activate();
    controller.start(parameters(10, 20, 3.0));

    realMs += 15_000;
    controller.tick();

    assertEquals(300, service().getElapsedSimSeconds());
    assertEquals(600, service().getTotalSimSeconds());
    assertEquals(4, service().getExpectedPackages());
    assertEquals(2, service().getGeneratedPackages());
    assertEquals(1, service().getCompletedPackages());
    assertEquals(0, service().getOverheatingEvents());
    assertEquals(2, service().getPackagesRed() + service().getPackagesBlue() + service().getPackagesWhite());
    assertEquals(173.28, service().getAverageLeadTimeSeconds(), 173.28 * 0.05);
    assertEquals(12.0, service().getRealThroughput(), 1e-9);
  }

  @Test
  void progressIsPublishedEveryQuarterSecond() {
    getBackend().activate();
    controller.start(parameters(60, 100, 1.5));

    realMs += 200;
    controller.tick();
    assertEquals(0, service().getElapsedSimSeconds());
    realMs += 50;
    controller.tick();
    assertEquals(25, service().getElapsedSimSeconds());
  }

  @Test
  void aRunEndsAtItsDurationAndIsStoredWithItsResults() {
    getBackend().activate();
    controller.start(parameters(10, 100, 3.0));
    long id = service().getActiveRunId();
    controller.start(parameters(10, 100, 3.0));

    runToTheEnd(10, 100);

    assertEquals("", service().getStatusMessage());
    assertEquals(6000, realMs);
    assertEquals(0, service().getActiveRunId());
    assertEquals(id, service().getLastEndedRunId());
    assertEquals(600, service().getElapsedSimSeconds());
    SimulationRun stored = run(id);
    assertFalse(stored.isRunning());
    assertEquals(6000, stored.getDuration());
    assertEquals(Optional.of(START.plusSeconds(6)), stored.getTimeEnded());
    assertEquals(4, stored.getGeneratedPackages());
    assertEquals(39.78, stored.getTotalEnergy(), 39.78 * 0.05);
    assertEquals(List.of(4), new ArrayList<>(stored.getPackagesPerHourList()));
    assertEquals(10, stored.getEnergySeriesMinutesList().size());
    assertEquals(6, stored.getResultsList().size());
  }

  /** AC-7: the parameters of AC-3 at s = 20, stopped 15 s after the start. */
  @Test
  void aStoppedRunIsStoredWithTheResultsUpToTheStop() {
    getBackend().activate();
    controller.start(parameters(10, 20, 3.0));
    long id = service().getActiveRunId();
    pass(14_950);

    // the stop itself comes between two ticks
    realMs += 50;
    controller.stop();

    assertFalse(service().isRunActive());
    assertEquals(id, service().getLastEndedRunId());
    assertEquals(1, service().getCompletedPackages());
    SimulationRun stored = run(id);
    assertFalse(stored.isRunning());
    assertEquals(15_000, stored.getDuration());
    assertEquals(4, stored.getExpectedPackages());
    assertEquals(2, stored.getGeneratedPackages());
    assertEquals(20.26, stored.getTotalEnergy(), 20.26 * 0.05);
    assertEquals(5, stored.getEnergySeriesMinutesList().size());
  }

  /** AC-8 and PER-3: the parameters of AC-5 at two speeds. */
  @Test
  void theSpeedHardlyChangesTheResults() {
    getBackend().activate();
    List<SimulationRun> runs = new ArrayList<>();
    for (int speed : new int[] {10, 500}) {
      controller.start(parameters(150, speed, 1.0));
      long id = service().getActiveRunId();
      runToTheEnd(150, speed);
      runs.add(run(id));
    }

    SimulationRun slow = runs.get(0);
    SimulationRun fast = runs.get(1);
    assertEquals(slow.getGeneratedPackages(), fast.getGeneratedPackages(), slow.getGeneratedPackages() * 0.05);
    assertEquals(slow.getTotalEnergy(), fast.getTotalEnergy(), slow.getTotalEnergy() * 0.05);
    assertEquals(86, slow.getGeneratedPackages(), 5);
  }

  @Test
  void stoppingWithoutARunOnlySaysSo() {
    getBackend().activate();

    controller.stop();

    assertEquals(RunController.NOTHING_TO_STOP, service().getStatusMessage());
    assertEquals(0, storedRuns());
    assertEquals(0, service().getLastEndedRunId());
  }

  @Test
  void logsStartsOverheatingAndEnds() {
    getBackend().activate();
    controller.start(parameters(60, 500, 1.5));
    long id = service().getActiveRunId();

    runToTheEnd(60, 500);

    assertTrue(log.get(0).startsWith("Run " + id + " started: T = 60 min, s = 500, g = 1.5"), log.get(0));
    assertEquals(2, log.stream()
        .filter(line -> line.startsWith("Run " + id + ": VacuumGripper01 overheated at "))
        .count(), log.toString());
    assertEquals("Run " + id + " ended (completed): 36 packages generated", log.get(log.size() - 1));

    controller.start(parameters(60, 1, 1.5));
    controller.stop();
    assertTrue(log.get(log.size() - 1).contains("ended (stopped): 1 packages generated"), log.get(log.size() - 1));
  }

  @Test
  void aRunLeavesTheLiveTwinsAlone() {
    getBackend().activate();
    new FtdtServerApplication() {
      {
        initEntities();
      }
    };
    List<String> before = liveTwins();

    controller.start(parameters(60, 500, 1.0));
    runToTheEnd(60, 500);

    assertEquals(before, liveTwins());
    assertEquals(6, before.size());
    assertTrue(before.stream().anyMatch(t -> t.contains("getHorizontal=0")), before.toString());
  }

  private static List<String> liveTwins() {
    List<MachineData> twins = new ArrayList<>();
    twins.addAll(FtdtManager.getSortingLineTwinList());
    twins.addAll(FtdtManager.getVacuumGripperTwinList());
    twins.addAll(FtdtManager.getConveyorBeltTwinList());
    twins.addAll(FtdtManager.getMultiProcessingTwinList());
    twins.addAll(FtdtManager.getHighBayTwinList());
    List<String> described = new ArrayList<>();
    for (MachineData twin : twins) {
      described.add(describe(twin));
    }
    Collections.sort(described);
    return described;
  }

  /** The timestamp and every value of a twin, read through all of its getters. */
  private static String describe(MachineData twin) {
    return Arrays.stream(twin.getClass().getMethods())
        .filter(m -> m.getParameterCount() == 0
            && (m.getName().startsWith("get") || m.getName().startsWith("is"))
            && (m.getReturnType().isPrimitive() || m.getReturnType().isEnum()
            || m.getReturnType() == String.class || m.getReturnType() == LocalDateTime.class
            || Number.class.isAssignableFrom(m.getReturnType()) || m.getReturnType() == Boolean.class)
            && !m.getName().endsWith("Present"))
        .map(m -> {
          try {
            return m.getName() + "=" + m.invoke(twin);
          } catch (ReflectiveOperationException e) {
            throw new AssertionError(m.getName(), e);
          }
        })
        .sorted()
        .collect(Collectors.joining(", ", twin.getMachineName() + ": ", ""));
  }

  @Test
  void theCommandsOfTheServiceStartAndStopRuns() {
    getBackend().activate();

    SimulationService.executeStartRun(0, 0, 10, 20, 3.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6);
    long id = service().getActiveRunId();
    SimulationService.executeStartRun(0, 0, 10, 20, 3.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0);

    assertEquals(RunController.ALREADY_ACTIVE, service().getStatusMessage());
    assertEquals(1, storedRuns());
    assertEquals(List.of(1.1, 1.2, 1.3, 1.4, 1.5, 1.6),
        new ArrayList<>(run(id).getParams().getMachinePowerMultipliersList()));

    SimulationService.executeStopRun();

    assertFalse(service().isRunActive());
    assertFalse(run(id).isRunning());
  }

  @Test
  void aRunNobodySimulatesIsReleased() {
    getBackend().activate();
    controller.start(parameters(60, 1, 1.0));
    long id = service().getActiveRunId();
    RunController afterCrash = new RunController(() -> 0, () -> START.plusDays(1), new SharedRandom(1));

    afterCrash.tick();
    assertTrue(service().isRunActive(), "a tick alone releases nothing");
    afterCrash.recover();

    assertFalse(service().isRunActive());
    assertEquals(0, service().getActiveRunId());
    assertFalse(run(id).isRunning());
    assertEquals(Optional.of(START.plusDays(1)), run(id).getTimeEnded());
    afterCrash.start(parameters(10, 1, 1.0));
    assertTrue(service().isRunActive());
  }

  @Test
  void pacingNeverPassesTheEndOfTheRun() {
    assertEquals(0, Pacing.simulatedTime(-5, 10, 1000));
    assertEquals(300_000, Pacing.simulatedTime(15_000, 20, 600_000));
    assertEquals(600_000, Pacing.simulatedTime(30_000, 20, 600_000));
    assertEquals(1000, Pacing.simulatedTime(Long.MAX_VALUE / 2, 500, 1000));
    assertEquals(999, Pacing.simulatedTime(333, 3, 1000));
    assertEquals(1000, Pacing.simulatedTime(334, 3, 1000));
  }
}
