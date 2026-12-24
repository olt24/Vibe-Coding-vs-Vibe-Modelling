package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtDAOFactory;
import ftdt.FtdtManager;
import ftdt.FtdtTestContext;
import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.config.EnvironmentDatabaseProperties;
import ftdt.sim.RunClock;
import ftdt.sim.SharedRandom;
import ftdt.test_infrastructure.FtdtDBTestSetup;
import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.apache.commons.io.IOUtils;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.backendrte.common.DatabaseAccessManager;
import umlp.backendrte.common.DatabaseAccessManager4SQL;
import umlp.test_rte.ClientSetup;

/**
 * A run controlled through the run controller on a real H2 database file is still there, with its
 * parameters and six results, after the application is restarted on the same file. Like
 * {@code RunStoreRestartTest} it uses its own file under {@code build/test-db}.
 */
class RunControllerRestartTest extends FtdtDBTestSetup {

  private static final Path TEST_DB_DIR = Paths.get("build", "test-db");
  private static final String TEST_DB_NAME = "ftdt-runcontrol";

  private boolean dropFirst = true;

  RunControllerRestartTest() {
    super(ClientSetup.of(0));
  }

  private static String testDatabaseUrl() {
    String absolute = TEST_DB_DIR.toAbsolutePath().resolve(TEST_DB_NAME).toString();
    return "jdbc:h2:file:" + absolute.replace(File.separator, "/");
  }

  @Override
  public void _init() throws Exception {
    FtdtTestContext.clear();
    Thread thread = Thread.currentThread();
    ClassLoader previous = thread.getContextClassLoader();
    thread.setContextClassLoader(new EnvironmentDatabaseProperties(previous,
        key -> "database_url".equals(key) ? testDatabaseUrl() : null));
    try {
      DatabaseAccessManager4SQL.init();
    } finally {
      thread.setContextClassLoader(previous);
    }
    initBackendManager();
    if (dropFirst) {
      DatabaseAccessManager.executeStatement("DROP ALL OBJECTS");
    }
    DatabaseAccessManager4SQL.initSchema(
        IOUtils.resourceToString("/Ftdt.sql", StandardCharsets.UTF_8));
    FtdtDAOFactory.init();
    super._init();
  }

  private static void deleteTestDatabase() throws IOException {
    Files.createDirectories(TEST_DB_DIR);
    for (String suffix : new String[] {".mv.db", ".trace.db", ".lock.db"}) {
      Files.deleteIfExists(TEST_DB_DIR.resolve(TEST_DB_NAME + suffix));
    }
  }

  @BeforeEach
  void setUp() throws Exception {
    deleteTestDatabase();
    dropFirst = true;
    _init();
    getBackend().activate();
    try (java.sql.Connection connection = DatabaseAccessManager.getConnection()) {
      // guard: never run against the development database
      assertTrue(connection.getMetaData().getURL().contains(TEST_DB_NAME));
    }
  }

  @AfterEach
  void tearDown() throws Exception {
    _cleanup();
  }

  private void restart() throws Exception {
    _cleanup();
    dropFirst = false;
    _init();
    getBackend().activate();
  }

  @Test
  void aControlledRunIsReadableAfterARestart() throws Exception {
    long[] now = {1_000L};
    RunClock clock = () -> now[0];
    RunController controller = new RunController(clock, false, new SingletonRunStatusSink(),
        () -> new SharedRandom(1));
    List<Double> multipliers = new ArrayList<>(Arrays.asList(1.0, 1.5, 1.0, 2.0, 1.0, 0.5));
    assertNull(controller.start(0, 0, 10, 20, 3.0, multipliers));
    long id = FtdtManager.getSimulationService().getActiveRunId();
    assertTrue(id > 0);
    now[0] += 15_000; // 5 minutes simulated
    assertTrue(controller.stop());

    restart();

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());
    assertEquals(2, run.getGeneratedPackages());
    assertEquals(4, run.getExpectedPackages());
    assertEquals(20, run.getParams().getSpeedMultiplier());
    assertEquals(10, run.getParams().getSimulationMinutes());
    assertEquals(3.0, run.getParams().getPackageGenerationInterval());
    assertEquals(multipliers, run.getParams().getMachinePowerMultipliersList());
    assertEquals(3.0, run.getVectorG());
    assertEquals(1.5, run.getVectorMVacuumGripper02());
    assertEquals(0.5, run.getVectorMHighBay01());
    assertEquals(6, run.getResultsList().size());
    String[] order = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
        "MultiProcessing01", "HighBay01"};
    for (int i = 0; i < 6; i++) {
      MachineResult result = run.getResultsList().get(i);
      assertEquals(order[i], result.getMachineName());
      assertTrue(result.getEnergy() > 0, order[i]);
    }
    assertEquals(5, run.getEnergySeriesList().size());
    // the state of the service singleton survives as well
    assertFalse(FtdtManager.getSimulationService().isRunActive());
    assertEquals(id, FtdtManager.getSimulationService().getLastEndedRunId());
  }
}
