package ftdt;

import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.List;

import static ftdt.LiveTwinAssertions.assertSixInitialTwins;
import static ftdt.LiveTwinAssertions.liveTwinIds;
import static org.junit.jupiter.api.Assertions.assertEquals;

/** The initialisation against real persistence, using the in-memory test database. */
class LiveTwinDatabaseTest extends FtdtSQLDBTestSetup {

  LiveTwinDatabaseTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void createsSixTwinsAndDeletesADuplicate() {
    getBackend().activate();
    new FtdtServerApplication().initEntities();
    assertSixInitialTwins();
    List<Long> originals = liveTwinIds();
    FtdtManager.sortingLineTwinBuilder()
        .machineName("SortingLine01")
        .timestamp(LocalDateTime.now())
        .build()
        .orElseThrow();

    new FtdtServerApplication().initEntities();

    assertEquals(originals, liveTwinIds());
    assertSixInitialTwins();
  }
}
