package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The package tracking page (SRS SIM-8): rows, statistics and the hint without a run. */
class PackageTrackingTest extends FtdtMockTestSetup {

  PackageTrackingTest() {
    super(ClientSetup.of(1));
  }

  private PackageTracking openPage() {
    getBackend().activate();
    FtdtManager.getSimulationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    PackageTracking page = new PackageTracking();
    page.init();
    return page;
  }

  private void makePackage(long id, Colour colour, String machine, int progress,
      boolean completed) {
    getBackend().activate();
    FtdtManager.simPackageBuilder().packageId(id).colour(colour).machineName(machine)
        .progressPercent(progress).completed(completed).build().get();
    getClients(0).activate();
  }

  private void backendService(boolean active) {
    getBackend().activate();
    FtdtManager.getSimulationService().setRunActive(active);
    getClients(0).activate();
  }

  @Test
  void withoutARunThePageShowsTheHintCondition() {
    PackageTracking page = openPage();
    assertNotNull(page.findService());
    assertFalse(page.isRunActive(), "the page shows 'No run active.' instead of the table");
  }

  @Test
  void anActiveRunShowsTheTable() {
    PackageTracking page = openPage();
    backendService(true);
    assertTrue(page.isRunActive());
  }

  @Test
  void aRowShowsIdColourMachineAndProgress() {
    PackageTracking page = openPage();
    backendService(true);
    makePackage(12, Colour.RED, "VacuumGripper02", 17, false);
    assertEquals(1, page.getRows().size());
    SimPackage p = page.getRows().get(0);
    assertEquals("12", page.getIdText(p));
    assertEquals("RED", page.getColourOf(p));
    assertEquals("VacuumGripper02", page.getMachineOf(p));
    assertEquals("17 %", page.getProgressOf(p));
  }

  @Test
  void rowsAreNewestFirstAndFollowNewPackages() {
    PackageTracking page = openPage();
    backendService(true);
    makePackage(3, Colour.BLUE, "SortingLine01", 0, false);
    makePackage(1, Colour.WHITE, "HighBay01", 100, true);
    makePackage(2, Colour.RED, "ConveyorBelt01", 33, false);
    assertEquals(3, page.getRows().size());
    assertEquals("3", page.getIdText(page.getRows().get(0)));
    assertEquals("2", page.getIdText(page.getRows().get(1)));
    assertEquals("1", page.getIdText(page.getRows().get(2)));
    assertEquals("100 %", page.getProgressOf(page.getRows().get(2)));
    makePackage(4, Colour.RED, "SortingLine01", 0, false);
    assertEquals("4", page.getIdText(page.getRows().get(0)), "a new package appears on top");
  }

  @Test
  void aChangedPackageIsShownAfterTheChange() {
    PackageTracking page = openPage();
    backendService(true);
    makePackage(5, Colour.RED, "SortingLine01", 0, false);
    getBackend().activate();
    for (SimPackage p : FtdtManager.getSimPackageList()) {
      p.setMachineName("VacuumGripper02");
      p.setProgressPercent(17);
    }
    getClients(0).activate();
    SimPackage shown = page.getRows().get(0);
    assertEquals("VacuumGripper02", page.getMachineOf(shown));
    assertEquals("17 %", page.getProgressOf(shown));
  }

  @Test
  void theStatisticsComeFromTheRunStatus() {
    PackageTracking page = openPage();
    getBackend().activate();
    SimulationService s = FtdtManager.getSimulationService();
    s.setRunActive(true);
    s.setPackagesRed(12);
    s.setPackagesBlue(10);
    s.setPackagesWhite(9);
    s.setAverageLeadTimeSeconds(173.28);
    s.setRealThroughput(36.0);
    getClients(0).activate();
    assertEquals("Packages per colour: red 12, blue 10, white 9", page.getColourCountsText());
    assertEquals("Average lead time: 173.3 s", page.getLeadTimeText());
    assertEquals("Real throughput: 36.0 packages/h", page.getThroughputText());
  }

  @Test
  void theStatisticsStartAtZero() {
    PackageTracking page = openPage();
    assertEquals("Packages per colour: red 0, blue 0, white 0", page.getColourCountsText());
    assertEquals("Average lead time: 0.0 s", page.getLeadTimeText());
    assertEquals("Real throughput: 0.0 packages/h", page.getThroughputText());
  }

  @Test
  void aPageWithoutTheSingletonShowsTheHintAndNoStatistics() {
    getClients(0).activate();
    PackageTracking page = new PackageTracking(); // not initialised: no singleton
    assertFalse(page.isRunActive());
    assertEquals("Packages per colour: red 0, blue 0, white 0", page.getColourCountsText());
    assertEquals(0, page.getRows().size());
  }
}
