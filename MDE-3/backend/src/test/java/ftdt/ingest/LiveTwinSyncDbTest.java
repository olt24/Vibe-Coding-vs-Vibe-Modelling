package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The synchronisation against a real SQL database (in-memory H2, set by the backend test task so
 * that the development database is never touched): writes reach the database through the
 * generated DAOs and a new synchronisation resumes from them.
 */
class LiveTwinSyncDbTest extends FtdtSQLDBTestSetup {

  private static final String EXEC =
      "PLC/Island 1/HighBay/HighBay01/measurements/internal/isExecuting";
  private static final String UP = "PLC/Island 1/HighBay/HighBay01/measurements/output/highbayActUp";
  private static final String HORIZONTAL =
      "PLC/Island 1/HighBay/HighBay01/measurements/input/highbaySensHorizontalEncoderCounter";

  LiveTwinSyncDbTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void writesReachTheDatabaseAndASecondSyncResumesFromThem() {
    getBackend().activate();
    LiveTwinInitializer.ensureTwins();
    assertEquals(1, FtdtManager.getHighBayTwinList().size());

    MessageProcessor processor = new MessageProcessor();
    LiveTwinSync sync = new LiveTwinSync(processor.state());
    sync.resume();

    LocalDateTime t = LocalDateTime.of(2026, 3, 1, 12, 0, 0);
    processor.process(EXEC, "{\"value\": true}", t);
    processor.process(UP, "{\"value\": true}", t);
    processor.process(HORIZONTAL, "{\"value\": 4242}", t);

    assertTrue(sync.flush() > 0);
    assertEquals(1, sync.snapshotTick());
    assertEquals(6, sync.activityTick());

    HighBayTwin twin = FtdtManager.getHighBayTwinList().get(0);
    assertEquals(MachineState.RUNNING, twin.getState());
    assertTrue(twin.isCantileverUp());
    assertEquals(4242L, twin.getHorizontal());
    assertEquals(1, FtdtManager.getHighBaySnapshotList().size());
    assertEquals(6, FtdtManager.getActivitySampleList().size());

    // a restart: new in-memory state, new synchronisation, the same database
    TwinState fresh = new TwinState();
    LiveTwinSync restarted = new LiveTwinSync(fresh);
    restarted.resume();
    TwinValues restored = fresh.get("HighBay01");
    assertEquals(MachineState.RUNNING, restored.state());
    assertTrue(restored.cantileverUp());
    assertEquals(4242L, restored.bayHorizontal());
    // nothing to repeat after the resume
    assertEquals(0, restarted.snapshotTick());
    assertEquals(1, FtdtManager.getHighBaySnapshotList().size());
  }
}
