package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.FtdtManagerImpl;
import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * Runs against a real SQL database (the in-memory H2 database set by the backend test task, so
 * the development database is never touched). "Restart" means a new manager and DAO factory on
 * the same database: nothing is served from an object cache, everything is read from SQL.
 */
class RunStoreDbTest extends FtdtSQLDBTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 3, 1, 12, 0, 0);
  private static final LocalDateTime END = LocalDateTime.of(2026, 3, 1, 12, 5, 0);
  private static final List<Double> MULTIPLIERS = Arrays.asList(0.5, 1.2, 1.4, 1.6, 1.8, 2.0);

  RunStoreDbTest() {
    super(ClientSetup.of(0));
  }

  private static RunResultValues results() {
    List<RunResultValues.MachineValues> machines = new ArrayList<>();
    for (int i = 0; i < 6; i++) {
      machines.add(new RunResultValues.MachineValues(10.5 + i, i, 100 + i));
    }
    return new RunResultValues(150, 86, 24, 36.0, 1, 1.67, Arrays.asList(36, 34, 16), 731.1,
        Arrays.asList(5.5, 6.5, 7.5), machines);
  }

  private static void restart() {
    FtdtManagerImpl.init();
  }

  @Test
  void aFinishedRunIsReadBackFromTheDatabaseAfterARestart() {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, 2, 30, 50, 1.5, MULTIPLIERS), START);
    RunStore.finishRun(id, results(), END, 300_000L);

    SimulationRun before = FtdtManager.getSimulationRunSure(id);
    restart();
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertNotSame(before, run, "the run must be loaded again, not served from a cache");

    assertEquals("Run 2026-03-01 12:00:00", run.getName());
    assertEquals(START, run.getTimeCreated());
    assertEquals(Optional.of(END), run.getTimeEnded());
    assertEquals(300_000L, run.getDuration());
    assertFalse(run.isRunning());
    assertEquals(1.5, run.getVectorG());
    assertEquals(0.5, run.getVectorMSortingLine01());
    assertEquals(2.0, run.getVectorMHighBay01());
    assertEquals(150, run.getExpectedPackages());
    assertEquals(86, run.getGeneratedPackages());
    assertEquals(24, run.getEstimatedThroughput());
    assertEquals(36.0, run.getRealThroughput());
    assertEquals(1.67, run.getRealTimePerPackage());
    assertEquals(731.1, run.getTotalEnergy());
    assertEquals(Arrays.asList(36, 34, 16), run.getPackagesPerHourList());
    assertEquals(Arrays.asList(5.5, 6.5, 7.5), run.getEnergySeriesList());
  }

  @Test
  void parametersAndSixResultsSurviveARestart() {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(1, 2, 30, 50, 1.5, MULTIPLIERS), START);
    RunStore.finishRun(id, results(), END, 1L);
    restart();

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    ftdt.SimulationParameters p = run.getParams();
    assertEquals(1, p.getSimulationDays());
    assertEquals(2, p.getSimulationHours());
    assertEquals(30, p.getSimulationMinutes());
    assertEquals(50, p.getSpeedMultiplier());
    assertEquals(1.5, p.getPackageGenerationInterval());
    assertEquals(MULTIPLIERS, p.getMachinePowerMultipliersList());

    Map<String, MachineResult> map = new HashMap<>();
    for (MachineResult r : run.getResultsList()) {
      map.put(r.getMachineName(), r);
    }
    assertEquals(6, map.size());
    for (int i = 0; i < 6; i++) {
      MachineResult r = map.get(SimConstants.MACHINES.get(i));
      assertEquals(10.5 + i, r.getEnergy(), SimConstants.MACHINES.get(i));
      assertEquals(i, r.getOverheatingCounter());
      assertEquals(100 + i, r.getProcessedSteps());
    }
  }

  @Test
  void anActiveRunIsReadBackAsActiveWithoutEndTime() {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, 0, 5, 20, 5.0, MULTIPLIERS), START);
    restart();
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertTrue(run.isRunning());
    assertEquals(Optional.empty(), run.getTimeEnded());
    assertTrue(run.getPackagesPerHourList().isEmpty());
    assertEquals(6, run.getResultsList().size());
  }

  @Test
  void idsAreGeneratedByTheDatabaseInCreationOrder() {
    getBackend().activate();
    RunParameters p = new RunParameters(0, 0, 5, 20, 5.0, MULTIPLIERS);
    long a = RunStore.createRun(p, START);
    long b = RunStore.createRun(p, START.plusMinutes(1));
    restart();
    assertTrue(a > 0);
    assertTrue(b > a);
    assertEquals(2, FtdtManager.getSimulationRunList().size());
  }
}
