package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The whole path of a run: engine, results, stored outcome, stored run read back through the
 * generated manager. The generated test base class runs {@code _init()} itself.
 */
class RunResultsStoreTest extends FtdtMockTestSetup {

  RunResultsStoreTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void theResultsOfAnEngineRunAreStoredAndReadBack() {
    getBackend().activate();
    List<Double> multipliers = new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
    SimulationEngine engine = new SimulationEngine(1.5, multipliers, new SharedRandom(1));
    LocalDateTime start = LocalDateTime.of(2026, 5, 12, 9, 0, 0);
    long id = RunStore.createRun(new RunParameters(0, 1, 0, 60, 1.5, multipliers), start);

    engine.advanceTo(60 * 60_000L);
    engine.finish();
    RunResults results = RunResults.of(engine, 60, 1.5);
    RunStore.finishRun(id, results.toOutcome(), start.plusMinutes(1), 1_000L);

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());
    assertEquals(results.getExpectedPackages(), run.getExpectedPackages());
    assertEquals(results.getGeneratedPackages(), run.getGeneratedPackages());
    assertEquals(results.getEstimatedThroughput(), run.getEstimatedThroughput());
    assertEquals(results.getRealThroughput(), run.getRealThroughput());
    assertEquals(results.getEstimatedTimePerPackage(), run.getEstimatedTimePerPackage());
    assertEquals(results.getRealTimePerPackage(), run.getRealTimePerPackage());
    assertEquals(results.getTotalEnergy(), run.getTotalEnergy());
    assertEquals(Arrays.asList(36), run.getPackagesPerHourList());
    assertEquals(results.getEnergySeries().size(), run.getEnergySeriesList().size());
    assertEquals(60, run.getEnergySeriesList().size());
    assertEquals(results.getEnergySeries(), run.getEnergySeriesList());

    assertEquals(6, run.getResultsList().size());
    for (int i = 0; i < 6; i++) {
      MachineResult stored = run.getResultsList().get(i);
      assertEquals(results.getMachineNames().get(i), stored.getMachineName());
      assertEquals(results.getEnergyPerMachine().get(i), stored.getEnergy());
      assertEquals(results.getOverheatingCounters().get(i), stored.getOverheatingCounter());
      assertEquals(results.getProcessedSteps().get(i), stored.getProcessedSteps());
    }
    assertEquals(2, run.getResultsList().get(3).getOverheatingCounter()); // VacuumGripper01
    assertTrue(run.getTotalEnergy() > 290 && run.getTotalEnergy() < 297);
  }

  @Test
  void aStoppedRunStoresItsResultsForTheElapsedTimeWithTheConfiguredDuration() {
    getBackend().activate();
    List<Double> multipliers = new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
    SimulationEngine engine = new SimulationEngine(3, multipliers, new SharedRandom(1));
    LocalDateTime start = LocalDateTime.of(2026, 5, 12, 9, 0, 0);
    long id = RunStore.createRun(new RunParameters(0, 0, 10, 20, 3.0, multipliers), start);

    engine.advanceTo(5 * 60_000L); // stopped at 5 minutes of a 10 minute run
    engine.finish();
    RunResults results = RunResults.of(engine, 10, 3);
    RunStore.finishRun(id, results.toOutcome(), start.plusSeconds(15), 15_000L);

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());
    assertEquals(4, run.getExpectedPackages()); // the configured T
    assertEquals(2, run.getGeneratedPackages());
    assertEquals(5, run.getEnergySeriesList().size());
    assertEquals(15_000L, run.getDuration());
  }
}
