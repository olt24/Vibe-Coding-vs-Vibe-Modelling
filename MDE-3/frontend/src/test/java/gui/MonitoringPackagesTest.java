package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The Monitoring page passes the packages to the schematic only while a run is active. */
class MonitoringPackagesTest extends FtdtMockTestSetup {

  MonitoringPackagesTest() {
    super(ClientSetup.of(1));
  }

  private Monitoring openPage() {
    getBackend().activate();
    FtdtManager.getSimulationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    Monitoring page = new Monitoring();
    page.init();
    return page;
  }

  private void makePackage(long id, Colour colour, String machine) {
    getBackend().activate();
    FtdtManager.simPackageBuilder().packageId(id).colour(colour).machineName(machine)
        .progressPercent(0).completed(false).build().get();
    getClients(0).activate();
  }

  private void runActive(boolean active) {
    getBackend().activate();
    FtdtManager.getSimulationService().setRunActive(active);
    getClients(0).activate();
  }

  @Test
  void noPackagesAreDrawnWithoutARun() {
    Monitoring page = openPage();
    makePackage(1, Colour.RED, "SortingLine01"); // left over from a run that has ended
    assertEquals(0, page.getSchematicPackages().size());
  }

  @Test
  void theLastRunPackagesAreDrawnWhileARunIsActive() {
    Monitoring page = openPage();
    makePackage(1, Colour.RED, "SortingLine01");
    makePackage(2, Colour.BLUE, "VacuumGripper02");
    runActive(true);
    assertEquals(2, page.getSchematicPackages().size());
    runActive(false);
    assertEquals(0, page.getSchematicPackages().size(), "gone again when the run ends");
  }

  @Test
  void aNewPackageAppearsInTheSchematicWhileTheRunIsActive() {
    Monitoring page = openPage();
    runActive(true);
    assertEquals(0, page.getSchematicPackages().size());
    makePackage(7, Colour.WHITE, "ConveyorBelt01");
    assertEquals(1, page.getSchematicPackages().size());
    SimPackage shown = page.getSchematicPackages().get(0);
    assertEquals(7L, shown.getPackageId());
  }

  @Test
  void everyCallBuildsAFreshList() {
    Monitoring page = openPage();
    runActive(true);
    assertTrue(page.getSchematicPackages() != page.getSchematicPackages());
  }
}
