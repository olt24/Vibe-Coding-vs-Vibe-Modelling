package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The package tracking view, the markers and the legend (SIM-8, MON-2): the selection and texts of
 * {@link PackageTrackingLogic} and a SimulatedGUI test that follows a package from the backend
 * context to the Simulation page and the schematic helpers in the client context.
 *
 * <p>The mock transport cannot load a singleton, so the page gets the backend's instance.
 */
class PackageTrackingTest extends FtdtMockTestSetup {

  PackageTrackingTest() {
    super(ClientSetup.of(1));
  }

  private static SimPackage pack(long id, Colour colour, String machine, int percent,
      boolean completed) {
    return FtdtManager.simPackageBuilder().packageId(id).colour(colour).machineName(machine)
        .progressPercent(percent).completed(completed).build().get();
  }

  private static List<SimPackage> listOf(SimPackage... packages) {
    List<SimPackage> list = new ArrayList<>();
    for (SimPackage p : packages) {
      list.add(p);
    }
    return list;
  }

  // --- the logic --------------------------------------------------------------------------

  @Test
  void packagesAreListedNewestFirstWithoutChangingTheGivenList() {
    getBackend().activate();
    SimPackage a = pack(3, Colour.RED, "SortingLine01", 0, false);
    SimPackage b = pack(9, Colour.BLUE, "HighBay01", 100, true);
    SimPackage c = pack(5, Colour.WHITE, "ConveyorBelt01", 33, false);
    List<SimPackage> given = listOf(a, b, c);
    List<SimPackage> sorted = PackageTrackingLogic.newestFirst(given);
    assertEquals(9L, sorted.get(0).getPackageId());
    assertEquals(5L, sorted.get(1).getPackageId());
    assertEquals(3L, sorted.get(2).getPackageId());
    assertEquals(3L, given.get(0).getPackageId());
    assertTrue(PackageTrackingLogic.newestFirst(null).isEmpty());
  }

  @Test
  void markersAndLegendCoverOnlyPackagesInTheLineWhileARunIsActive() {
    getBackend().activate();
    List<SimPackage> packages = listOf(
        pack(12, Colour.RED, "ConveyorBelt01", 33, false),
        pack(13, Colour.RED, "ConveyorBelt01", 33, false),
        pack(14, Colour.BLUE, "VacuumGripper02", 16, false),
        pack(7, Colour.WHITE, "HighBay01", 100, true));
    assertEquals(PackageTrackingLogic.MARKER + PackageTrackingLogic.MARKER,
        PackageTrackingLogic.markers("ConveyorBelt01", Colour.RED, packages, true));
    assertEquals(PackageTrackingLogic.MARKER,
        PackageTrackingLogic.markers("VacuumGripper02", Colour.BLUE, packages, true));
    assertEquals("", PackageTrackingLogic.markers("VacuumGripper02", Colour.RED, packages, true));
    assertEquals("", PackageTrackingLogic.markers("HighBay01", Colour.WHITE, packages, true));
    assertEquals("", PackageTrackingLogic.markers("ConveyorBelt01", Colour.RED, packages, false));

    List<String> legend = PackageTrackingLogic.legendLines(packages, true);
    assertEquals(3, legend.size());
    assertTrue(legend.get(0).endsWith("Package 12 (RED) in ConveyorBelt01"));
    assertTrue(legend.get(1).endsWith("Package 13 (RED) in ConveyorBelt01"));
    assertTrue(legend.get(2).endsWith("Package 14 (BLUE) in VacuumGripper02"));
    assertTrue(PackageTrackingLogic.legendLines(packages, false).isEmpty());
  }

  @Test
  void theHeldListIsReplacedByFreshListsOnAddAndDelete() {
    getBackend().activate();
    SimPackage a = pack(1, Colour.RED, "SortingLine01", 0, false);
    SimPackage b = pack(2, Colour.BLUE, "SortingLine01", 0, false);
    List<SimPackage> held = listOf(a);
    List<SimPackage> added = PackageTrackingLogic.withAdded(held, b);
    assertEquals(2, added.size());
    assertEquals(1, held.size(), "the given list is not changed");
    assertEquals(2, PackageTrackingLogic.withAdded(added, b).size(), "no duplicate");
    assertEquals(1, PackageTrackingLogic.withAdded(null, a).size());
    List<SimPackage> removed = PackageTrackingLogic.without(added, a.getGemId());
    assertEquals(1, removed.size());
    assertEquals(2L, removed.get(0).getPackageId());
    assertEquals(2, added.size(), "the given list is not changed");
    assertEquals(0, PackageTrackingLogic.without(null, 5L).size());
  }

  @Test
  void textsShowProgressAndStatistics() {
    assertEquals("50 %", PackageTrackingLogic.progressText(50, false));
    assertEquals("100 % (completed)", PackageTrackingLogic.progressText(100, true));
    assertEquals("12.3", PackageTrackingLogic.oneDecimal(12.34));
    assertEquals("0.0", PackageTrackingLogic.oneDecimal(0));
    assertEquals("5.0", PackageTrackingLogic.oneDecimal(4.96));
    assertEquals("Packages per colour: red 3, blue 2, white 1",
        PackageTrackingLogic.colourSummary(3, 2, 1));
    assertEquals("Average lead time: 12.3 s, real throughput: 34.5 packages per hour",
        PackageTrackingLogic.statisticsSummary(12.34, 34.46));
  }

  // --- SimulatedGUI -----------------------------------------------------------------------

  private Simulation simulationPage(SimulationService service) {
    getClients(0).activate();
    Simulation page = new Simulation();
    page.setSimulationService(service);
    page.init();
    return page;
  }

  @Test
  void aPackageAppearsAsARowAndAsALegendEntryOnlyWhileARunIsActive() {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    Simulation page = simulationPage(service);
    PackageTracking tracking = new PackageTracking();
    assertTrue(tracking.isTrackingIdle(page.getSimulationService()));
    assertFalse(tracking.isTrackingActive(page.getSimulationService()));
    assertTrue(page.getSimPackages().isEmpty());

    getBackend().activate();
    service.setRunActive(true);
    service.setPackagesRed(1);
    service.setAverageLeadTimeSeconds(12.34);
    service.setRealThroughput(34.46);
    pack(4, Colour.RED, "VacuumGripper02", 16, false);

    getClients(0).activate();
    assertTrue(tracking.isTrackingActive(page.getSimulationService()));
    assertFalse(tracking.isTrackingIdle(page.getSimulationService()));
    List<SimPackage> rows = tracking.newestFirst(page.getSimPackages());
    assertEquals(1, rows.size());
    SimPackage p = rows.get(0);
    assertEquals("4", tracking.idText(p));
    assertEquals("RED", tracking.colourText(p));
    assertEquals("VacuumGripper02", tracking.machineText(p));
    assertEquals("16 %", tracking.progressInfo(p));
    assertEquals("Packages per colour: red 1, blue 0, white 0",
        tracking.colourInfo(page.getSimulationService()));
    assertEquals("Average lead time: 12.3 s, real throughput: 34.5 packages per hour",
        tracking.statisticsInfo(page.getSimulationService()));

    LineSchematic schematic = new LineSchematic();
    assertEquals(PackageTrackingLogic.MARKER,
        schematic.markersRed("VacuumGripper02", page.getSimPackages(), true));
    assertEquals("", schematic.markersBlue("VacuumGripper02", page.getSimPackages(), true));
    assertEquals(1, schematic.legendEntries(page.getSimPackages(), true).size());
    assertTrue(schematic.legendEntries(page.getSimPackages(), true).get(0)
        .endsWith("Package 4 (RED) in VacuumGripper02"));

    getBackend().activate();
    service.setRunActive(false);
    getClients(0).activate();
    assertTrue(tracking.isTrackingIdle(page.getSimulationService()));
    assertEquals("", schematic.markersRed("VacuumGripper02", page.getSimPackages(), false));
    assertTrue(schematic.legendEntries(page.getSimPackages(), false).isEmpty());
  }

  @Test
  void aNewPackageInTheBackendReachesTheClientList() {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    Simulation page = simulationPage(service);
    assertEquals(0, page.getSimPackages().size());
    getBackend().activate();
    pack(1, Colour.WHITE, "SortingLine01", 0, false);
    pack(2, Colour.BLUE, "SortingLine01", 0, false);
    getClients(0).activate();
    assertEquals(2, page.getSimPackages().size());
  }
}
