package gui;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/* Guard 1 of the page is the tracking view, guard 3 the hint; iteration 2 lists the packages. */
class PackageTrackingGUITest extends FtdtMockTestSetup {

  PackageTrackingGUITest() {
    super(ClientSetup.of(1));
  }

  private SimulationService backendService() {
    getBackend().activate();
    return FtdtManager.getSimulationService();
  }

  private void setRunActive(boolean active) {
    backendService().setRunActive(active);
    getClients(0).activate();
  }

  private SimPackage createPackage(long packageId, Colour colour, String machineName, int progress) {
    getBackend().activate();
    SimPackage created = FtdtManager.simPackageBuilder()
        .packageId(packageId).colour(colour).machineName(machineName)
        .progressPercent(progress).build().orElseThrow();
    getClients(0).activate();
    return created;
  }

  private PackageTracking openPage() {
    getClients(0).activate();
    PackageTracking page = new PackageTracking();
    page.init();
    return page;
  }

  private static List<String> rows(PackageTracking page) {
    List<String> rows = new ArrayList<>();
    for (SimPackage shown : page.getIt2Iterable()) {
      rows.add(String.join(" | ", page.getRowIdValue(shown), page.getRowColourValue(shown),
          page.getRowMachineValue(shown), page.getRowProgressValue(shown)));
    }
    return rows;
  }

  @Test
  void saysThatNoRunIsActive() {
    setRunActive(false);

    PackageTracking page = openPage();

    assertFalse(page.getGuard1Condition(), "no tracking view");
    assertTrue(page.getGuard3Condition(), "hint");
    assertEquals("no run active", page.getNoRunHintValue());
  }

  @Test
  void showsARowAfterAPackageAppears() {
    setRunActive(true);
    PackageTracking page = openPage();
    assertTrue(page.getGuard1Condition(), "tracking view");
    assertFalse(page.getGuard3Condition(), "no hint");
    assertEquals(List.of(), rows(page));

    createPackage(0, Colour.RED, "SortingLine01", 0);

    assertEquals(List.of("#0 | RED | SortingLine01 | 0 %"), rows(page));
  }

  @Test
  void listsTheNewestFirstAndFollowsAPackage() {
    setRunActive(true);
    SimPackage first = createPackage(0, Colour.RED, "ConveyorBelt01", 33);
    createPackage(2, Colour.WHITE, "SortingLine01", 0);
    createPackage(1, Colour.BLUE, "VacuumGripper02", 17);
    PackageTracking page = openPage();

    getBackend().activate();
    first.setMachineName("HighBay01");
    first.setProgressPercent(100);
    getClients(0).activate();

    assertEquals(
        List.of("#2 | WHITE | SortingLine01 | 0 %",
            "#1 | BLUE | VacuumGripper02 | 17 %",
            "#0 | RED | HighBay01 | 100 %"),
        rows(page));
  }

  @Test
  void showsTheFiguresOfTheRun() {
    SimulationService service = backendService();
    service.setPackagesRed(3);
    service.setPackagesBlue(2);
    service.setPackagesWhite(1);
    service.setAverageLeadTimeSeconds(175.04);
    service.setRealThroughput(20.55);
    setRunActive(true);

    PackageTracking page = openPage();

    assertEquals("Red 3 · Blue 2 · White 1", page.getColourCountsValue());
    assertEquals("Average lead time: 175.0 s", page.getLeadTimeValue());
    assertEquals("Real throughput: 20.6 packages/h", page.getThroughputValue());
  }
}
