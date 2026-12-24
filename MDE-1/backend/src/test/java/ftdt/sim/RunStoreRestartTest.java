package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtDAOFactory;
import ftdt.FtdtManager;
import ftdt.FtdtTestContext;
import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.config.EnvironmentDatabaseProperties;
import ftdt.test_infrastructure.FtdtDBTestSetup;
import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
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
 * Restart of the application on a real H2 database file: runs stored before the stop are read back
 * with their parameters, lists and six results. Like {@code LiveTwinSyncRestartTest} it uses its
 * own file under {@code build/test-db}, redirects {@code database_url} with the class loader
 * wrapper of the application, and repeats the initialisation without the drop to restart.
 */
class RunStoreRestartTest extends FtdtDBTestSetup {

  private static final Path TEST_DB_DIR = Paths.get("build", "test-db");
  private static final String TEST_DB_NAME = "ftdt-runs";
  private static final LocalDateTime START = LocalDateTime.of(2026, 5, 12, 9, 8, 7);

  private boolean dropFirst = true;

  RunStoreRestartTest() {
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

  /** Stops the application and starts it again on the same database file. */
  private void restart() throws Exception {
    _cleanup();
    dropFirst = false;
    _init();
    getBackend().activate();
  }

  private static List<Long> runIds() {
    return new ArrayList<>(FtdtManager.getSimulationRunList().getIDs());
  }

  @Test
  void aFinishedAndAnUnfinishedRunSurviveARestartWithEverything() throws Exception {
    long finished = RunStore.createRun(RunStoreTest.parameters(), START);
    RunStore.finishRun(finished, RunStoreTest.outcome(), START.plusMinutes(7), 4321L);
    long unfinished = RunStore.createRun(new RunParameters(0, 0, 5, 1, 1.0,
        new ArrayList<>(Arrays.asList(0.5, 0.5, 0.5, 0.5, 0.5, 2.0))), START.plusHours(1));
    assertTrue(finished > 0);
    assertTrue(unfinished > finished);

    restart();

    assertEquals(Arrays.asList(finished, unfinished), runIds().stream().sorted().toList());
    SimulationRun run = FtdtManager.getSimulationRunSure(finished);
    assertEquals("Run 2026-05-12 09:08:07", run.getName());
    assertEquals(START, run.getTimeCreated());
    assertEquals(START.plusMinutes(7), run.getTimeEnded());
    assertFalse(run.isRunning());
    assertEquals(4321L, run.getDuration());
    assertEquals(2.5, run.getVectorG());
    assertEquals(1.5, run.getVectorMVacuumGripper02());
    assertEquals(1.1, run.getVectorMHighBay01());
    assertEquals(10, run.getExpectedPackages());
    assertEquals(9, run.getGeneratedPackages());
    assertEquals(30, run.getEstimatedThroughput());
    assertEquals(28.5, run.getRealThroughput());
    assertEquals(6, run.getEstimatedTimePerPackage());
    assertEquals(6.5, run.getRealTimePerPackage());
    assertEquals(123.5, run.getTotalEnergy());
    assertEquals(Arrays.asList(3, 4, 2), run.getPackagesPerHourList());
    assertEquals(Arrays.asList(1.5, 2.5, 3.5), run.getEnergySeriesList());

    assertEquals(1, run.getParams().getSimulationDays());
    assertEquals(2, run.getParams().getSimulationHours());
    assertEquals(3, run.getParams().getSimulationMinutes());
    assertEquals(10, run.getParams().getSpeedMultiplier());
    assertEquals(2.5, run.getParams().getPackageGenerationInterval());
    assertEquals(Arrays.asList(1.0, 1.5, 0.5, 2.0, 1.0, 1.1),
        run.getParams().getMachinePowerMultipliersList());

    assertEquals(6, run.getResultsList().size());
    for (int i = 0; i < 6; i++) {
      MachineResult result = run.getResultsList().get(i);
      assertEquals(RunValueClassesTest.ORDER[i], result.getMachineName());
      assertEquals(10.5 * (i + 1), result.getEnergy());
      assertEquals(i, result.getOverheatingCounter());
      assertEquals(100 + i, result.getProcessedSteps());
      assertTrue(result.getGemId() > 0);
    }

    SimulationRun open = FtdtManager.getSimulationRunSure(unfinished);
    assertTrue(open.isRunning());
    assertEquals(RunStore.NOT_ENDED, open.getTimeEnded());
    assertEquals(6, open.getResultsList().size());
    assertEquals(Arrays.asList(0.5, 0.5, 0.5, 0.5, 0.5, 2.0),
        open.getParams().getMachinePowerMultipliersList());
    assertTrue(open.getPackagesPerHourList().isEmpty());

    // an unfinished run can still be finished after the restart; a finished one cannot
    RunStore.finishRun(unfinished, RunStoreTest.outcome(), START.plusHours(2), 99L);
    assertFalse(FtdtManager.getSimulationRunSure(unfinished).isRunning());
    assertThrows(IllegalStateException.class,
        () -> RunStore.finishRun(finished, RunStoreTest.outcome(), START, 1L));
  }

  @Test
  void idsKeepGrowingAfterARestart() throws Exception {
    long first = RunStore.createRun(RunStoreTest.parameters(), START);
    restart();
    long second = RunStore.createRun(RunStoreTest.parameters(), START.plusMinutes(1));
    assertTrue(second > first, first + " < " + second);
    assertEquals(2, runIds().size());
  }
}
