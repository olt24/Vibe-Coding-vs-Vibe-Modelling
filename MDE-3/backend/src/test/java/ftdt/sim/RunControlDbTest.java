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
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** A finished run and the singleton status are read back from SQL after a restart. */
class RunControlDbTest extends FtdtSQLDBTestSetup {

  RunControlDbTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void aRunAndTheStatusSurviveARestart() {
    getBackend().activate();
    RunControllerTest.FakeClock clock = new RunControllerTest.FakeClock();
    RunController c = new RunController(clock, new ServiceStatusSink());
    assertTrue(c.start(new RunParameters(0, 1, 0, 500, 1.5,
        Arrays.asList(0.5, 1.2, 1.4, 1.6, 1.8, 2.0))));
    long id = c.status().activeRunId;
    while (c.isActive()) {
      clock.advance(50);
      c.tick();
    }
    SimulationRun before = FtdtManager.getSimulationRunSure(id);

    FtdtManagerImpl.init(); // the backend restarts on the same database

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertNotSame(before, run, "read again from SQL, not from a cache");
    assertFalse(run.isRunning());
    assertTrue(run.getTimeEnded().isPresent());
    assertEquals(60 * 60_000L / 500, run.getDuration());
    assertEquals(40, run.getExpectedPackages(), "ceil(60 / 1.5)");
    assertTrue(run.getGeneratedPackages() > 0);
    assertEquals(60, run.getEnergySeriesList().size());
    assertEquals(1.5, run.getParams().getPackageGenerationInterval());
    assertEquals(Arrays.asList(0.5, 1.2, 1.4, 1.6, 1.8, 2.0),
        run.getParams().getMachinePowerMultipliersList());
    assertEquals(0.5, run.getVectorMSortingLine01());
    Map<String, MachineResult> results = new HashMap<>();
    for (MachineResult r : run.getResultsList()) {
      results.put(r.getMachineName(), r);
    }
    assertEquals(6, results.size());
    double sum = 0;
    for (MachineResult r : results.values()) {
      sum += r.getEnergy();
    }
    assertEquals(run.getTotalEnergy(), sum, 1e-6);

    assertEquals(id, FtdtManager.getSimulationService().getLastEndedRunId());
    assertFalse(FtdtManager.getSimulationService().isRunActive());
  }
}
