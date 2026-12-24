package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.FtdtManagerImpl;
import ftdt.MachineState;
import ftdt.SimulatedTwin;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import java.util.Arrays;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The simulated twins on a real SQL database: they persist, and a backend start resets them. */
class SimulatedTwinDbTest extends FtdtSQLDBTestSetup {

  SimulatedTwinDbTest() {
    super(ClientSetup.of(0));
  }

  private static SimulationEngine finishedRun() {
    SimulationEngine e = new SimulationEngine(60 * 60_000L, 1.5,
        Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0), new SharedRandom(42));
    e.advanceTo(60 * 60_000L);
    return e;
  }

  @Test
  void theTwinsAndTheirSamplesAreReadBackFromSqlAfterARestart() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    mirror.reset();
    SimulationEngine e = finishedRun();
    mirror.sync(e, 0);
    FtdtManagerImpl.init(); // the manager is created again on the same database

    assertEquals(6, FtdtManager.getSimulatedTwinList().size());
    assertEquals(6, FtdtManager.getSimulatedSampleList().size());
    for (SimulatedTwin t : FtdtManager.getSimulatedTwinList()) {
      if (t.getMachineName().equals("VacuumGripper01")) {
        assertEquals(2, t.getOverheatingCounter());
      }
    }
  }

  @Test
  void aBackendStartResetsTheTwinsAndRemovesTheSamplesOfAnEarlierRun() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    mirror.reset();
    mirror.sync(finishedRun(), 0);
    mirror.sync(finishedRun(), 1500);
    FtdtManagerImpl.init();
    assertTrue(FtdtManager.getSimulatedSampleList().size() >= 12);

    // what the ticker does when the backend is ready: reset of the run control with the real mirror
    RunController c = new RunController(new RunControllerTest.FakeClock(),
        new RunControllerTest.RecordingSink(), RunPersistence.STORE, new SimPackageMirror(),
        new SimulatedTwinMirror());
    c.reset();
    assertEquals(6, FtdtManager.getSimulatedTwinList().size(), "the twins are kept");
    assertEquals(0, FtdtManager.getSimulatedSampleList().size());
    for (SimulatedTwin t : FtdtManager.getSimulatedTwinList()) {
      assertEquals(0, t.getOverheatingCounter(), t.getMachineName());
      assertEquals(MachineState.IDLE, t.getState(), t.getMachineName());
    }
    FtdtManagerImpl.init();
    assertEquals(0, FtdtManager.getSimulatedSampleList().size(), "and the removal is stored");
    for (SimulatedTwin t : FtdtManager.getSimulatedTwinList()) {
      assertEquals(0, t.getOverheatingCounter(), t.getMachineName());
    }
  }
}
