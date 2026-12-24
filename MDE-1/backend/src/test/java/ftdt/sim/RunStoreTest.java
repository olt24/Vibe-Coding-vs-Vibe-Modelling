package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * Values written by {@link RunStore}, its rejections and the ids of runs, on the generated mock
 * manager. The generated test base class runs {@code _init()} itself.
 */
class RunStoreTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 5, 12, 9, 8, 7);

  RunStoreTest() {
    super(ClientSetup.of(0));
  }

  static RunParameters parameters() {
    return new RunParameters(1, 2, 3, 10, 2.5,
        new ArrayList<>(Arrays.asList(1.0, 1.5, 0.5, 2.0, 1.0, 1.1)));
  }

  static RunOutcome outcome() {
    return new RunOutcome(10, 9, 30, 28.5, 6, 6.5,
        new ArrayList<>(Arrays.asList(3, 4, 2)), 123.5,
        new ArrayList<>(Arrays.asList(1.5, 2.5, 3.5)), RunValueClassesTest.machines());
  }

  private static SimulationRun read(long id) {
    return FtdtManager.getSimulationRunSure(id);
  }

  private static List<String> resultNames(SimulationRun run) {
    List<String> names = new ArrayList<>();
    for (MachineResult result : run.getResultsList()) {
      names.add(result.getMachineName());
    }
    return names;
  }

  @Test
  void aNewRunIsStoredAsRunningWithItsParametersAndSixEmptyResults() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    SimulationRun run = read(id);

    assertTrue(id > 0);
    assertEquals("Run 2026-05-12 09:08:07", run.getName());
    assertEquals(START, run.getTimeCreated());
    assertEquals(RunStore.NOT_ENDED, run.getTimeEnded());
    assertTrue(run.isRunning());
    assertEquals(0L, run.getDuration());
    assertTrue(run.getPackagesPerHourList().isEmpty());
    assertTrue(run.getEnergySeriesList().isEmpty());

    assertEquals(2.5, run.getVectorG());
    assertEquals(1.0, run.getVectorMSortingLine01());
    assertEquals(1.5, run.getVectorMVacuumGripper02());
    assertEquals(0.5, run.getVectorMConveyorBelt01());
    assertEquals(2.0, run.getVectorMVacuumGripper01());
    assertEquals(1.0, run.getVectorMMultiProcessing01());
    assertEquals(1.1, run.getVectorMHighBay01());

    assertEquals(1, run.getParams().getSimulationDays());
    assertEquals(2, run.getParams().getSimulationHours());
    assertEquals(3, run.getParams().getSimulationMinutes());
    assertEquals(10, run.getParams().getSpeedMultiplier());
    assertEquals(2.5, run.getParams().getPackageGenerationInterval());
    assertEquals(Arrays.asList(1.0, 1.5, 0.5, 2.0, 1.0, 1.1),
        run.getParams().getMachinePowerMultipliersList());

    assertEquals(Arrays.asList("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
        "VacuumGripper01", "MultiProcessing01", "HighBay01"), resultNames(run));
    for (MachineResult result : run.getResultsList()) {
      assertEquals(0.0, result.getEnergy());
      assertEquals(0, result.getOverheatingCounter());
      assertEquals(0, result.getProcessedSteps());
    }
  }

  @Test
  void finishingStoresEveryResultAndEndsTheRun() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    LocalDateTime end = START.plusMinutes(7);
    RunStore.finishRun(id, outcome(), end, 4321L);
    SimulationRun run = read(id);

    assertFalse(run.isRunning());
    assertEquals(end, run.getTimeEnded());
    assertEquals(4321L, run.getDuration());
    assertEquals(10, run.getExpectedPackages());
    assertEquals(9, run.getGeneratedPackages());
    assertEquals(30, run.getEstimatedThroughput());
    assertEquals(28.5, run.getRealThroughput());
    assertEquals(6, run.getEstimatedTimePerPackage());
    assertEquals(6.5, run.getRealTimePerPackage());
    assertEquals(123.5, run.getTotalEnergy());
    assertEquals(Arrays.asList(3, 4, 2), run.getPackagesPerHourList());
    assertEquals(Arrays.asList(1.5, 2.5, 3.5), run.getEnergySeriesList());

    assertEquals(6, run.getResultsList().size());
    for (int i = 0; i < 6; i++) {
      MachineResult result = run.getResultsList().get(i);
      assertEquals(RunValueClassesTest.ORDER[i], result.getMachineName());
      assertEquals(10.5 * (i + 1), result.getEnergy());
      assertEquals(i, result.getOverheatingCounter());
      assertEquals(100 + i, result.getProcessedSteps());
    }
    // the parameters are untouched
    assertEquals(10, run.getParams().getSpeedMultiplier());
  }

  @Test
  void anUnknownRunCannotBeFinishedAndNothingChanges() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    assertThrows(IllegalArgumentException.class,
        () -> RunStore.finishRun(id + 999, outcome(), START, 1L));
    assertThrows(IllegalArgumentException.class,
        () -> RunStore.finishRun(0L, outcome(), START, 1L));
    assertTrue(read(id).isRunning());
    assertEquals(1, FtdtManager.getSimulationRunList().getIDs().size());
  }

  @Test
  void aRunCannotBeFinishedTwiceAndTheFirstResultsStay() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    RunStore.finishRun(id, outcome(), START.plusMinutes(1), 1000L);

    RunOutcome other = new RunOutcome(99, 98, 97, 96.5, 95, 94.5,
        new ArrayList<Integer>(), 999.0, new ArrayList<Double>(), RunValueClassesTest.machines());
    IllegalStateException e = assertThrows(IllegalStateException.class,
        () -> RunStore.finishRun(id, other, START.plusMinutes(2), 2000L));
    assertTrue(e.getMessage().contains("already finished"), e.getMessage());

    SimulationRun run = read(id);
    assertEquals(9, run.getGeneratedPackages());
    assertEquals(1000L, run.getDuration());
    assertEquals(Arrays.asList(3, 4, 2), run.getPackagesPerHourList());
    assertEquals(START.plusMinutes(1), run.getTimeEnded());
  }

  @Test
  void twoRunsGetDistinctPositiveIdsInCreationOrder() {
    getBackend().activate();
    long first = RunStore.createRun(parameters(), START);
    long second = RunStore.createRun(parameters(), START); // same second, same name
    assertTrue(first > 0);
    assertTrue(second > first);
    assertEquals(read(first).getName(), read(second).getName());
    RunStore.finishRun(second, outcome(), START.plusMinutes(1), 10L);
    assertTrue(read(first).isRunning());
    assertFalse(read(second).isRunning());
    assertEquals(6, read(first).getResultsList().size());
    assertEquals(6, read(second).getResultsList().size());
  }

  @Test
  void creatingNeedsParametersAndAStartTime() {
    getBackend().activate();
    assertThrows(IllegalArgumentException.class, () -> RunStore.createRun(null, START));
    assertThrows(IllegalArgumentException.class, () -> RunStore.createRun(parameters(), null));
    assertEquals(0, FtdtManager.getSimulationRunList().getIDs().size());
  }

  @Test
  void theRunNameUsesTheAgreedFormat() {
    assertEquals("Run 2026-01-02 03:04:05", RunStore.runName(LocalDateTime.of(2026, 1, 2, 3, 4, 5)));
  }

  @Test
  void noSourceFileDeletesARun() throws IOException {
    String forbidden = "delete" + "SimulationRun";
    List<Path> roots = Arrays.asList(Paths.get("src"), Paths.get("..", "frontend", "src"));
    List<String> hits = new ArrayList<>();
    for (Path root : roots) {
      if (!Files.exists(root)) {
        continue;
      }
      try (Stream<Path> files = Files.walk(root)) {
        for (Path file : files.filter(Files::isRegularFile)
            .filter(f -> f.toString().endsWith(".java") || f.toString().endsWith(".ts")
                || f.toString().endsWith(".gui"))
            .collect(Collectors.toList())) {
          if (new String(Files.readAllBytes(file), StandardCharsets.UTF_8).contains(forbidden)) {
            hits.add(file.toString());
          }
        }
      }
    }
    assertEquals(new ArrayList<String>(), hits, "a run must never be deleted (SIM-9)");
  }
}
