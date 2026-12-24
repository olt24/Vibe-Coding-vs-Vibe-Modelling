package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** Creating and finishing runs with the mock manager. */
class RunStoreTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 1, 2, 3, 4, 5);
  private static final LocalDateTime END = LocalDateTime.of(2026, 1, 2, 3, 9, 41);
  // distinct values so that a mix-up of the machine order is detected
  private static final List<Double> MULTIPLIERS = Arrays.asList(0.5, 1.2, 1.4, 1.6, 1.8, 2.0);

  RunStoreTest() {
    super(ClientSetup.of(0));
  }

  private static RunParameters parameters() {
    return new RunParameters(1, 2, 30, 50, 1.5, MULTIPLIERS);
  }

  private static RunResultValues results() {
    List<RunResultValues.MachineValues> machines = new ArrayList<>();
    for (int i = 0; i < 6; i++) {
      machines.add(new RunResultValues.MachineValues(10.0 + i, i, 100 + i));
    }
    return new RunResultValues(150, 86, 24, 36.0, 1, 1.67, Arrays.asList(36, 34, 16), 731.1,
        Arrays.asList(5.5, 6.5, 7.5), machines);
  }

  private static Map<String, MachineResult> byMachine(SimulationRun run) {
    Map<String, MachineResult> map = new HashMap<>();
    for (MachineResult r : run.getResultsList()) {
      map.put(r.getMachineName(), r);
    }
    return map;
  }

  // ----------------------------------------------------------------- create

  @Test
  void createdRunIsActiveWithParametersAndVector() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    SimulationRun run = FtdtManager.getSimulationRunSure(id);

    assertEquals("Run 2026-01-02 03:04:05", run.getName());
    assertEquals(START, run.getTimeCreated());
    assertEquals(Optional.empty(), run.getTimeEnded());
    assertEquals(0L, run.getDuration());
    assertTrue(run.isRunning());

    // the vector: g, then the six multipliers in process order
    assertEquals(1.5, run.getVectorG());
    assertEquals(0.5, run.getVectorMSortingLine01());
    assertEquals(1.2, run.getVectorMVacuumGripper02());
    assertEquals(1.4, run.getVectorMConveyorBelt01());
    assertEquals(1.6, run.getVectorMVacuumGripper01());
    assertEquals(1.8, run.getVectorMMultiProcessing01());
    assertEquals(2.0, run.getVectorMHighBay01());

    assertTrue(run.getPackagesPerHourList().isEmpty());
    assertTrue(run.getEnergySeriesList().isEmpty());
    assertEquals(0, run.getGeneratedPackages());
    assertEquals(0.0, run.getTotalEnergy());
  }

  @Test
  void createdRunOwnsItsParameters() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    ftdt.SimulationParameters p = FtdtManager.getSimulationRunSure(id).getParams();
    assertEquals(1, p.getSimulationDays());
    assertEquals(2, p.getSimulationHours());
    assertEquals(30, p.getSimulationMinutes());
    assertEquals(50, p.getSpeedMultiplier());
    assertEquals(1.5, p.getPackageGenerationInterval());
    assertEquals(MULTIPLIERS, p.getMachinePowerMultipliersList());
  }

  @Test
  void createdRunHasSixEmptyResultsOnePerMachine() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertEquals(6, run.getResultsList().size());
    Map<String, MachineResult> map = byMachine(run);
    assertEquals(6, map.size());
    for (String machine : SimConstants.MACHINES) {
      MachineResult r = map.get(machine);
      assertEquals(0.0, r.getEnergy(), machine);
      assertEquals(0, r.getOverheatingCounter(), machine);
      assertEquals(0, r.getProcessedSteps(), machine);
    }
  }

  @Test
  void idsArePositiveDistinctAndIncreasing() {
    getBackend().activate();
    long first = RunStore.createRun(parameters(), START);
    long second = RunStore.createRun(parameters(), START.plusMinutes(1));
    assertTrue(first > 0);
    assertTrue(second > first);
    assertEquals(2, FtdtManager.getSimulationRunList().size());
  }

  @Test
  void runNameFollowsTheCreationTime() {
    assertEquals("Run 2026-12-31 23:59:58", RunStore.runName(LocalDateTime.of(2026, 12, 31, 23, 59, 58)));
    assertEquals("Run 2026-01-02 03:04:05", RunStore.runName(START));
  }

  // ----------------------------------------------------------------- finish

  @Test
  void finishWritesTheResults() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    RunStore.finishRun(id, results(), END, 336_000L);

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());
    assertEquals(Optional.of(END), run.getTimeEnded());
    assertEquals(336_000L, run.getDuration());
    assertEquals(150, run.getExpectedPackages());
    assertEquals(86, run.getGeneratedPackages());
    assertEquals(24, run.getEstimatedThroughput());
    assertEquals(36.0, run.getRealThroughput());
    assertEquals(1, run.getEstimatedTimePerPackage());
    assertEquals(1.67, run.getRealTimePerPackage());
    assertEquals(Arrays.asList(36, 34, 16), run.getPackagesPerHourList());
    assertEquals(731.1, run.getTotalEnergy());
    assertEquals(Arrays.asList(5.5, 6.5, 7.5), run.getEnergySeriesList());
  }

  @Test
  void finishWritesEachMachineResultToItsMachine() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    RunStore.finishRun(id, results(), END, 1L);
    Map<String, MachineResult> map = byMachine(FtdtManager.getSimulationRunSure(id));
    for (int i = 0; i < 6; i++) {
      MachineResult r = map.get(SimConstants.MACHINES.get(i));
      assertEquals(10.0 + i, r.getEnergy(), SimConstants.MACHINES.get(i));
      assertEquals(i, r.getOverheatingCounter());
      assertEquals(100 + i, r.getProcessedSteps());
    }
  }

  @Test
  void finishLeavesTheParametersAndTheVectorUnchanged() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    RunStore.finishRun(id, results(), END, 1L);
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertEquals(1.5, run.getVectorG());
    assertEquals(2.0, run.getVectorMHighBay01());
    assertEquals(MULTIPLIERS, run.getParams().getMachinePowerMultipliersList());
    assertEquals(30, run.getParams().getSimulationMinutes());
    assertEquals(START, run.getTimeCreated());
    assertEquals("Run 2026-01-02 03:04:05", run.getName());
  }

  @Test
  void finishingTwiceReplacesTheListsInsteadOfAppending() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    RunStore.finishRun(id, results(), END, 1L);
    RunStore.finishRun(id, results(), END, 2L);
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertEquals(Arrays.asList(36, 34, 16), run.getPackagesPerHourList());
    assertEquals(Arrays.asList(5.5, 6.5, 7.5), run.getEnergySeriesList());
    assertEquals(2L, run.getDuration());
  }

  @Test
  void anUnknownRunIsRejectedAndNothingChanges() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START);
    assertThrows(IllegalArgumentException.class,
        () -> RunStore.finishRun(id + 1000, results(), END, 1L));
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertTrue(run.isRunning());
    assertEquals(Optional.empty(), run.getTimeEnded());
    assertEquals(1, FtdtManager.getSimulationRunList().size());
  }

  @Test
  void finishingOneRunLeavesAnotherUntouched() {
    getBackend().activate();
    long a = RunStore.createRun(parameters(), START);
    long b = RunStore.createRun(parameters(), START.plusMinutes(1));
    RunStore.finishRun(a, results(), END, 1L);
    assertFalse(FtdtManager.getSimulationRunSure(a).isRunning());
    assertTrue(FtdtManager.getSimulationRunSure(b).isRunning());
    assertEquals(0.0, byMachine(FtdtManager.getSimulationRunSure(b)).get("HighBay01").getEnergy());
  }

  // ------------------------------------------------------------------ input

  @Test
  void parametersNeedExactlySixMultipliers() {
    assertThrows(IllegalArgumentException.class,
        () -> new RunParameters(0, 2, 30, 2, 1.0, Arrays.asList(1.0, 1.0)));
    assertThrows(IllegalArgumentException.class,
        () -> new RunParameters(0, 2, 30, 2, 1.0, null));
    assertEquals(150, new RunParameters(0, 2, 30, 2, 1.0, MULTIPLIERS).totalMinutes());
    assertEquals(1440 + 150, parameters().totalMinutes());
  }

  @Test
  void resultsNeedExactlySixMachineResults() {
    assertThrows(IllegalArgumentException.class, () -> new RunResultValues(1, 1, 1, 1.0, 1, 1.0,
        Arrays.asList(1), 1.0, Arrays.asList(1.0), new ArrayList<RunResultValues.MachineValues>()));
  }
}
