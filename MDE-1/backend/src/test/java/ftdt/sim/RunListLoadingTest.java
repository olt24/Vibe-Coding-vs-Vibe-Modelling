package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtDAOFactory;
import ftdt.FtdtManager;
import ftdt.FtdtTestContext;
import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.opt.RunIndex;
import ftdt.service.OptimizationStore;
import ftdt.service.RunIndexLoader;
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
import java.util.Collections;
import java.util.List;
import org.apache.commons.io.IOUtils;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import umlp.backendrte.common.DatabaseAccessManager;
import umlp.backendrte.common.DatabaseAccessManager4SQL;
import umlp.test_rte.ClientSetup;

/**
 * PER-5: the first page of the run list loads in under 3 seconds with 20,000 stored runs. The page
 * loads the ids, takes the newest 50 and batch loads only those runs, as the run list does. The
 * test uses its own H2 file under {@code build/test-db} like {@code RunStoreRestartTest}. Seeding
 * 20,000 runs takes a while, so the test is tagged {@code slow}.
 */
@Tag("slow")
class RunListLoadingTest extends FtdtDBTestSetup {

  private static final Path TEST_DB_DIR = Paths.get("build", "test-db");
  private static final String TEST_DB_NAME = "ftdt-runlist";
  private static final int RUNS = 20_000;
  private static final int PAGE = 50;

  private boolean dropFirst = true;

  RunListLoadingTest() {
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

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  @Test
  void theFirstPageOf50LoadsInUnder3SecondsWith20000Runs() throws Exception {
    RunIndex.shared().clear();
    long start = System.currentTimeMillis();
    for (int i = 0; i < RUNS; i++) {
      List<Double> m = ones();
      m.set(i % 6, 2.0);
      RunStore.createRun(new RunParameters(0, 0, 10, 20, 1.0, m),
          LocalDateTime.of(2026, 1, 1, 0, 0).plusSeconds(i));
    }
    System.out.println("seeded " + RUNS + " runs in " + (System.currentTimeMillis() - start) + " ms");
    assertEquals(RUNS, FtdtManager.getSimulationRunList().getIDs().size());

    // the application restarts: nothing is cached, as for the first user after a start
    _cleanup();
    dropFirst = false;
    _init();
    getBackend().activate();
    long loadStart = System.currentTimeMillis();
    assertEquals(RUNS, RunIndexLoader.load());
    System.out.println("run index loaded for " + RUNS + " runs in "
        + (System.currentTimeMillis() - loadStart) + " ms (start-up, once)");

    long begin = System.currentTimeMillis();
    List<SimulationRun> page = new ArrayList<>();
    for (SimulationRun run : FtdtManager.getFilteredSimulationRunList(RunWindow.newestFilter(PAGE))) {
      page.add(run);
    }
    long millis = System.currentTimeMillis() - begin;
    System.out.println("first page of " + page.size() + " runs loaded in " + millis + " ms");

    assertEquals(PAGE, page.size());
    List<Long> all = new ArrayList<>(FtdtManager.getSimulationRunList().getIDs());
    Collections.sort(all, Collections.reverseOrder());
    for (int i = 0; i < PAGE; i++) {
      assertEquals(all.get(i).longValue(), page.get(i).getGemId(), "newest first");
      assertTrue(page.get(i).getParams() != null && !page.get(i).getName().isEmpty());
    }
    assertTrue(millis < 3000, "loading the first page took " + millis + " ms");

    long beginThree = System.currentTimeMillis();
    List<SimulationRun> newestThree = new ArrayList<>();
    for (SimulationRun run : FtdtManager.getFilteredSimulationRunList(RunWindow.newestFilter(3))) {
      newestThree.add(run);
    }
    long millisThree = System.currentTimeMillis() - beginThree;
    System.out.println("newest 3 runs loaded in " + millisThree + " ms");
    assertEquals(3, newestThree.size());
    for (int i = 0; i < 3; i++) {
      assertEquals(all.get(i).longValue(), newestThree.get(i).getGemId(), "newest first");
    }
    assertTrue(millisThree < 3000, "loading the newest three took " + millisThree + " ms");

    // one run view: the run with its parameters, six machine results and its lists
    long beginView = System.currentTimeMillis();
    SimulationRun viewed = FtdtManager.getSimulationRunSure(all.get(RUNS / 2));
    int touched = viewed.getParams().getMachinePowerMultipliersList().size()
        + viewed.getPackagesPerHourList().size() + viewed.getEnergySeriesList().size();
    for (MachineResult result : viewed.getResultsList()) {
      touched += result.getMachineName().length();
    }
    long millisView = System.currentTimeMillis() - beginView;
    System.out.println("one run view loaded in " + millisView + " ms (" + touched + ")");
    assertEquals(6, viewed.getResultsList().size());
    assertTrue(millisView < 3000, "loading a run view took " + millisView + " ms");

    // an optimization request with the 20,000 runs in the index
    long beginOptimization = System.currentTimeMillis();
    long requestId = OptimizationStore.request(all.get(0), false, new boolean[6]);
    long millisOptimization = System.currentTimeMillis() - beginOptimization;
    System.out.println("optimization request took " + millisOptimization + " ms");
    assertTrue(requestId > 0);
    assertEquals(3, FtdtManager.getOptimizationRequestSure(requestId).getSuggestionsList().size());
    assertTrue(millisOptimization < 10_000, "the optimization took " + millisOptimization + " ms");
  }
}
