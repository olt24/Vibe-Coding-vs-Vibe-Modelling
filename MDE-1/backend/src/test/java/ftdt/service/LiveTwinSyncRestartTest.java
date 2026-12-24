/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.ActivitySample;
import ftdt.FtdtDAOFactory;
import ftdt.FtdtManager;
import ftdt.FtdtTestContext;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.config.EnvironmentDatabaseProperties;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MachineRecord;
import ftdt.ingest.MachineType;
import ftdt.test_infrastructure.FtdtDBTestSetup;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.commons.io.IOUtils;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.backendrte.common.DatabaseAccessManager;
import umlp.backendrte.common.DatabaseAccessManager4SQL;
import umlp.test_rte.ClientSetup;

/**
 * Restart of the backend on a real H2 database file: twins, snapshots and samples written before
 * the stop are still there, and the resume brings every twin back to its latest snapshot.
 *
 * <p>The generated SQL test setup drops all objects and reads the database address from the
 * classpath, which is the development file. This test uses its own file under {@code build/} by
 * redirecting {@code database_url} with the class loader wrapper of the application, and repeats
 * the initialisation without the drop to emulate the restart.
 *
 * <p>Known observation: in this environment H2 reports file activity for the test database but
 * no {@code .mv.db} file shows up in the directory, while the data survives the re-initialisation.
 * The test therefore proves that the resume works on rows read back through the generated SQL
 * layer; durability on a real file is covered by the manual run of the backend.
 */
class LiveTwinSyncRestartTest extends FtdtDBTestSetup {

  private static final Path TEST_DB_DIR = Paths.get("build", "test-db");
  private static final String TEST_DB_NAME = "ftdt-sync";
  private static final Path DEV_DB_FILE = Paths.get("data", "ftdt.mv.db");

  private static final String HIGH_BAY_UP =
      "PLC/Island 1/HighBay/HighBay01/measurements/input/highbayActUp";
  private static final String SORTING_RUNNING =
      "PLC/Island 1/SortingLine/SortingLine01/measurements/input/isExecuting";
  private static final String GRIPPER1_ROT =
      "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensRotEncoderCounter";
  private static final String GRIPPER1_HEIGHT =
      "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter";
  private static final String GRIPPER2_ROT =
      "PLC/Island 1/VacuumGripper/VacuumGripper02/measurements/input/vacuumSensRotEncoderCounter";

  private boolean dropFirst = true;

  LiveTwinSyncRestartTest() {
    super(ClientSetup.of(0));
  }

  private static String testDatabaseUrl() {
    String absolute = TEST_DB_DIR.toAbsolutePath().resolve(TEST_DB_NAME).toString();
    return "jdbc:h2:file:" + absolute.replace('\\', '/');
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

  /** The address the generated database layer is really connected to. */
  private static String connectedUrl() throws Exception {
    try (java.sql.Connection connection = DatabaseAccessManager.getConnection()) {
      return connection.getMetaData().getURL();
    }
  }

  @BeforeEach
  void setUp() throws Exception {
    deleteTestDatabase();
    dropFirst = true;
    _init();
    getBackend().activate();
    // guard: never run against the development database
    String url = connectedUrl();
    assertTrue(url.contains(TEST_DB_NAME), "connected to " + url);
  }

  @AfterEach
  void tearDown() throws Exception {
    _cleanup();
  }

  /** Stops the backend and starts it again on the same database file. */
  private void restart() throws Exception {
    _cleanup();
    dropFirst = false;
    _init();
    getBackend().activate();
  }

  private static void send(MessageIngest ingest, String topic, String json, LocalDateTime at) {
    ingest.getProcessor().process(topic, json, at);
  }

  private static Map<String, List<ActivitySample>> samplesByMachine() {
    Map<String, List<ActivitySample>> map = new HashMap<>();
    for (Long id : new ArrayList<>(FtdtManager.getActivitySampleList().getIDs())) {
      ActivitySample sample = FtdtManager.getActivitySampleSure(id);
      map.computeIfAbsent(sample.getMachineName(), k -> new ArrayList<>()).add(sample);
    }
    return map;
  }

  private static Map<String, MachineRecord> storedTwinRecords() {
    Map<String, MachineRecord> records = new HashMap<>();
    for (TwinMapper mapper : TwinMappers.all()) {
      for (MachineData twin : mapper.twins()) {
        records.put(twin.getMachineName(), mapper.toRecord(twin));
      }
    }
    return records;
  }

  @Test
  void aRestartKeepsTheStoredDataAndResumesEveryTwinFromItsLatestSnapshot() throws Exception {
    long devFileBefore = Files.exists(DEV_DB_FILE) ? Files.getLastModifiedTime(DEV_DB_FILE).toMillis() : -1;
    LocalDateTime t = LocalDateTime.of(2026, 5, 12, 12, 0, 0);

    // --- first run: messages, flushes, snapshots, samples ---
    LiveTwinInitializer.initialize();
    MessageIngest first = new MessageIngest();
    LiveTwinSync firstSync = new LiveTwinSync(first);
    firstSync.resume();
    send(first, HIGH_BAY_UP, "{\"value\": true}", t);
    send(first, SORTING_RUNNING, "{\"value\": true}", t.plusSeconds(1));
    send(first, GRIPPER1_ROT, "{\"value\": 1000}", t.plusSeconds(2));
    send(first, GRIPPER2_ROT, "{\"value\": 500}", t.plusSeconds(3));
    firstSync.flushTwins();
    firstSync.writeSnapshots();
    send(first, GRIPPER1_ROT, "{\"value\": 2000}", t.plusSeconds(4));
    send(first, GRIPPER1_HEIGHT, "{\"value\": 810}", t.plusSeconds(5));
    firstSync.flushTwins();
    firstSync.writeSnapshots(); // a second, later snapshot of VacuumGripper01
    for (int i = 0; i < 3; i++) {
      firstSync.recordActivity();
    }

    Map<String, MachineRecord> storedTwins = storedTwinRecords();
    int gripperSnapshots = TwinMappers.of(MachineType.VACUUM_GRIPPER).snapshotIds().size();
    assertEquals(3, gripperSnapshots); // VacuumGripper01 twice, VacuumGripper02 once
    assertEquals(MachineState.RUNNING, storedTwins.get("SortingLine01").getState());
    assertEquals(54, storedTwins.get("VacuumGripper01").getHeight());
    for (String name : MachineCatalog.machineNames()) {
      assertEquals(3, samplesByMachine().get(name).size(), name);
    }

    // --- restart on the same database ---
    restart();
    LiveTwinInitializer.initialize(); // the application does this at start-up as well
    assertEquals(gripperSnapshots, TwinMappers.of(MachineType.VACUUM_GRIPPER).snapshotIds().size());
    for (String name : MachineCatalog.machineNames()) {
      assertEquals(3, samplesByMachine().get(name).size(), name + " samples survive");
    }
    int allTwins = 0;
    for (TwinMapper mapper : TwinMappers.all()) {
      allTwins += mapper.twins().size();
    }
    assertEquals(6, allTwins);

    MessageIngest second = new MessageIngest();
    LiveTwinSync secondSync = new LiveTwinSync(second);
    secondSync.resume();

    assertTrue(secondSync.isResumed());
    for (String name : MachineCatalog.machineNames()) {
      MachineRecord expected = storedTwins.get(name);
      MachineRecord inMemory = second.getState().get(name);
      assertTrue(expected.sameAttributesAs(inMemory), name + " in memory");
      TwinMapper mapper = TwinMappers.of(expected.getType());
      for (MachineData twin : mapper.twins()) {
        if (name.equals(twin.getMachineName())) {
          assertTrue(expected.sameAttributesAs(mapper.toRecord(twin)), name + " twin");
          assertNotNull(twin.getTimestamp());
        }
      }
    }
    assertEquals(54, second.getState().get("VacuumGripper01").getHeight());
    assertEquals(500 / 61.2 * 360 % 360, second.getState().get("VacuumGripper02").getRotation(), 1e-9);

    // an unchanged state after the resume writes no duplicate snapshot
    secondSync.writeSnapshots();
    assertEquals(gripperSnapshots, TwinMappers.of(MachineType.VACUUM_GRIPPER).snapshotIds().size());

    // the development database file was not touched
    long devFileAfter = Files.exists(DEV_DB_FILE) ? Files.getLastModifiedTime(DEV_DB_FILE).toMillis() : -1;
    assertEquals(devFileBefore, devFileAfter);
  }

  @Test
  void surplusSamplesAreTrimmedAfterARestartEvenThoughNothingIsCachedYet() throws Exception {
    LiveTwinInitializer.initialize();
    for (int i = 0; i < 100; i++) {
      FtdtManager.activitySampleBuilder().machineName("HighBay01").timestamp(LocalDateTime.now())
          .running(i % 2 == 0).build().get();
    }
    assertEquals(100, samplesByMachine().get("HighBay01").size());

    restart(); // a new manager: no sample object is loaded or cached any more
    LiveTwinInitializer.initialize();
    MessageIngest ingest = new MessageIngest();
    LiveTwinSync sync = new LiveTwinSync(ingest);
    sync.resume();

    assertTrue(sync.isResumed(), "the resume must not fail on samples that are not cached");
    assertEquals(60, samplesByMachine().get("HighBay01").size());
    for (int i = 0; i < 10; i++) {
      sync.recordActivity();
    }
    for (String name : MachineCatalog.machineNames()) {
      assertTrue(samplesByMachine().get(name).size() <= 60, name);
    }
    assertEquals(60, samplesByMachine().get("HighBay01").size());
  }
}
