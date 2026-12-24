package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Colour;
import ftdt.FtdtDAOFactory;
import ftdt.FtdtManager;
import ftdt.FtdtTestContext;
import ftdt.config.EnvironmentDatabaseProperties;
import ftdt.test_infrastructure.FtdtDBTestSetup;
import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import org.apache.commons.io.IOUtils;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.backendrte.common.DatabaseAccessManager;
import umlp.backendrte.common.DatabaseAccessManager4SQL;
import umlp.test_rte.ClientSetup;

/**
 * Packages, simulated twins and samples left in the database by a run that was active when the
 * application ended are cleaned up at the next start-up. After a restart the stored objects are
 * not loaded, which the generated delete does not accept; the start-up clean-up loads them first.
 */
class StartUpCleanupRestartTest extends FtdtDBTestSetup {

  private static final Path TEST_DB_DIR = Paths.get("build", "test-db");
  private static final String TEST_DB_NAME = "ftdt-cleanup";

  private boolean dropFirst = true;

  StartUpCleanupRestartTest() {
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
      assertTrue(connection.getMetaData().getURL().contains(TEST_DB_NAME));
    }
  }

  @AfterEach
  void tearDown() throws Exception {
    _cleanup();
  }

  @Test
  void leftoverPackagesAndSamplesAreRemovedAfterARestart() throws Exception {
    for (int i = 0; i < 3; i++) {
      FtdtManager.simPackageBuilder().packageId((long) i).colour(Colour.RED).machineName("SortingLine01")
          .progressPercent(10).completed(false).build().get();
      FtdtManager.simulatedActivitySampleBuilder().machineName("HighBay01")
          .timestamp(LocalDateTime.now()).running(true).build().get();
    }
    assertEquals(3, FtdtManager.getSimPackageList().getIDs().size());

    _cleanup();
    dropFirst = false;
    _init(); // the application starts again on the same database file
    getBackend().activate();
    assertEquals(3, FtdtManager.getSimPackageList().getIDs().size(), "still stored");

    SingletonRunStatusSink sink = new SingletonRunStatusSink();
    sink.clearPackages();
    sink.initTwins();

    assertEquals(0, FtdtManager.getSimPackageList().getIDs().size());
    assertEquals(0, FtdtManager.getSimulatedActivitySampleList().getIDs().size());
    assertEquals(6, FtdtManager.getSimulatedTwinList().getIDs().size());

    _cleanup();
    _init(); // and once more: the six twins exist and are not created twice
    getBackend().activate();
    new SingletonRunStatusSink().initTwins();
    assertEquals(6, FtdtManager.getSimulatedTwinList().getIDs().size());
  }

  @Test
  void leftoverOptimizationRequestsAreDeletedAfterARestart() throws Exception {
    long runId = ftdt.sim.RunStore.createRun(new ftdt.sim.RunParameters(0, 2, 30, 2, 1.0,
        new java.util.ArrayList<>(java.util.Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0))),
        LocalDateTime.of(2026, 5, 12, 9, 8, 7));
    OptimizationStore.request(runId, false, new boolean[6]);
    assertEquals(1, FtdtManager.getOptimizationRequestList().getIDs().size());
    assertEquals(3, FtdtManager.getSuggestionList().getIDs().size());

    _cleanup();
    dropFirst = false;
    _init();
    getBackend().activate();
    assertEquals(1, FtdtManager.getOptimizationRequestList().getIDs().size(), "still stored");

    OptimizationStore.deleteAll();
    assertEquals(0, FtdtManager.getOptimizationRequestList().getIDs().size());
    assertEquals(0, FtdtManager.getSuggestionList().getIDs().size());
    assertEquals(1, ftdt.service.RunIndexLoader.load(new ftdt.opt.RunIndex()), "the run is kept");
  }

  @Test
  void aRunLeftActiveByACrashIsNotActiveAfterTheRestart() throws Exception {
    long id = ftdt.sim.RunStore.createRun(new ftdt.sim.RunParameters(0, 2, 30, 2, 1.0,
        new java.util.ArrayList<>(java.util.Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0))),
        LocalDateTime.of(2026, 5, 12, 9, 8, 7));
    SingletonRunStatusSink sink = new SingletonRunStatusSink();
    sink.runStarted(id, 9000L);
    assertTrue(FtdtManager.getSimulationService().isRunActive());
    assertTrue(FtdtManager.getSimulationRunSure(id).isRunning());

    _cleanup();
    dropFirst = false;
    _init(); // the application was killed while the run was active, and starts again
    getBackend().activate();
    assertTrue(FtdtManager.getSimulationService().isRunActive(), "still stored as active");

    new SingletonRunStatusSink().resetRunState();
    assertEquals(1, ftdt.sim.RunStore.endInterruptedRuns());
    assertEquals(false, FtdtManager.getSimulationService().isRunActive());
    assertEquals(0L, FtdtManager.getSimulationService().getActiveRunId());
    assertEquals(false, FtdtManager.getSimulationRunSure(id).isRunning());
    assertEquals(0, ftdt.sim.RunStore.endInterruptedRuns(), "nothing left to mark");
  }
}
