package ftdt.service;

import ftdt.ActivitySample;
import ftdt.FtdtManager;
import ftdt.ShortOfMemory;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.TwinState;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

/**
 * Old activity samples are dropped even after the backend has let them go from its memory, as it
 * does when memory runs short: the generated delete fails for an object that is only in the database.
 */
class SampleRotationTest extends FtdtSQLDBTestSetup {

  SampleRotationTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void keepsSixtySamplesAlthoughTheCacheWasEmptied() {
    getBackend().activate();
    LiveTwinSync sync = new LiveTwinSync(new TwinState(), () -> { });
    for (int i = 0; i < 60; i++) {
      sync.sampleActivity();
    }

    ShortOfMemory.emptySoftReferences();
    for (int i = 0; i < 5; i++) {
      sync.sampleActivity();
    }

    List<ActivitySample> stored = new ArrayList<>(FtdtManager.getActivitySampleList());
    assertEquals(60 * MachineCatalog.machineNames().size(), stored.size());
  }
}
