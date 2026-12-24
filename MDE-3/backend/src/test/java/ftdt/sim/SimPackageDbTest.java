package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.FtdtManagerImpl;
import ftdt.SimPackage;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import java.util.Arrays;
import java.util.TreeSet;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The package objects on a real SQL database: they persist, and a restart clears them (SIM-8). */
class SimPackageDbTest extends FtdtSQLDBTestSetup {

  SimPackageDbTest() {
    super(ClientSetup.of(0));
  }

  private static SimulationEngine longRun() {
    SimulationEngine e = new SimulationEngine(360 * 60_000L, 1.0,
        Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0), new SharedRandom(3));
    e.advanceTo(360 * 60_000L);
    return e;
  }

  @Test
  void theHundredNewestPackagesAreStoredAndReadBackFromSql() {
    getBackend().activate();
    SimulationEngine e = longRun();
    assertTrue(e.generatedPackages() > 150);
    new SimPackageMirror().sync(e);
    FtdtManagerImpl.init(); // the manager is created again on the same database

    TreeSet<Long> ids = new TreeSet<>();
    for (SimPackage p : FtdtManager.getSimPackageList()) {
      ids.add(p.getPackageId());
    }
    assertEquals(100, ids.size());
    assertEquals((long) e.generatedPackages() - 100, ids.first());
    assertEquals((long) e.generatedPackages() - 1, ids.last());
  }

  @Test
  void aBackendStartRemovesThePackagesThatAnEarlierRunLeftBehind() {
    getBackend().activate();
    new SimPackageMirror().sync(longRun());
    FtdtManagerImpl.init();
    assertEquals(100, FtdtManager.getSimPackageList().size(), "left behind by the earlier backend");

    // what the ticker does when the backend is ready: reset of the run control with the real mirror
    RunController c = new RunController(new RunControllerTest.FakeClock(),
        new RunControllerTest.RecordingSink(), RunPersistence.STORE, new SimPackageMirror());
    c.reset();
    assertEquals(0, FtdtManager.getSimPackageList().size());
    FtdtManagerImpl.init();
    assertEquals(0, FtdtManager.getSimPackageList().size(), "and the removal is stored");
  }

  @Test
  void aNewRunRemovesTheLeftoverPackagesOnTheDatabase() {
    getBackend().activate();
    new SimPackageMirror().sync(longRun());
    RunController c = new RunController(new RunControllerTest.FakeClock(),
        new RunControllerTest.RecordingSink(), RunPersistence.STORE, new SimPackageMirror());
    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    assertEquals(1, FtdtManager.getSimPackageList().size(), "only package 0 of the new run");
    assertEquals(0L, (long) FtdtManager.getSimPackageList().get(0).getPackageId());
  }
}
